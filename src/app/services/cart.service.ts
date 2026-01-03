import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CartItem, CartItemStatus, Toy } from '../interfaces';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = new BehaviorSubject<CartItem[]>([]);
  private nextId = 1;

  constructor() {
    const saved = localStorage.getItem('cartItems');
    if (saved) {
      const items = JSON.parse(saved);
      this.cartItems.next(items);
      this.nextId = Math.max(...items.map((i: CartItem) => i.id), 0) + 1;
    }
  }

  private saveToStorage(): void {
    localStorage.setItem('cartItems', JSON.stringify(this.cartItems.value));
  }

  getCartItems(): Observable<CartItem[]> {
    return this.cartItems.asObservable();
  }

  getCartItemCount(): Observable<number> {
    return this.cartItems.pipe(
      map(items => items.filter(i => i.status !== 'otkazano').length)
    );
  }

  getTotalPrice(): Observable<number> {
    return this.cartItems.pipe(
      map(items => items
        .filter(i => i.status !== 'otkazano')
        .reduce((sum, item) => sum + (item.toy.price * item.quantity), 0)
      )
    );
  }

  addToCart(toy: Toy): { success: boolean; message: string } {
    const current = this.cartItems.value;
    const existing = current.find(
      item => item.toy.id === toy.id && item.status === 'rezervisano'
    );
    if (existing) {
      return { success: false, message: 'Ova igračka je već u tvojoj korpi!' };
    }
    const newItem: CartItem = {
      id: this.nextId++,
      toy,
      status: 'rezervisano',
      quantity: 1,
      dateAdded: new Date()
    };
    this.cartItems.next([...current, newItem]);
    this.saveToStorage();
    return { success: true, message: 'Igračka je dodata u tvoju čarobnu korpu!' };
  }

  updateItemStatus(itemId: number, status: CartItemStatus): void {
    const current = this.cartItems.value;
    const index = current.findIndex(i => i.id === itemId);
    if (index !== -1) {
      const updated = [...current];
      updated[index] = { ...updated[index], status };
      this.cartItems.next(updated);
      this.saveToStorage();
    }
  }

  updateItemQuantity(itemId: number, quantity: number): void {
    const current = this.cartItems.value;
    const index = current.findIndex(i => i.id === itemId);
    if (index !== -1 && current[index].status === 'rezervisano') {
      const updated = [...current];
      updated[index] = { ...updated[index], quantity };
      this.cartItems.next(updated);
      this.saveToStorage();
    }
  }

  rateItem(itemId: number, rating: number): { success: boolean; message: string } {
    const current = this.cartItems.value;
    const index = current.findIndex(i => i.id === itemId);
    if (index === -1) {
      return { success: false, message: 'Artikal nije pronađen.' };
    }
    if (current[index].status !== 'pristiglo') {
      return { success: false, message: 'Možeš oceniti samo pristigle igračke.' };
    }
    const updated = [...current];
    updated[index] = { ...updated[index], userRating: rating };
    this.cartItems.next(updated);
    this.saveToStorage();
    return { success: true, message: 'Hvala na oceni! Mudra Sova je ponosna.' };
  }

  removeItem(itemId: number): { success: boolean; message: string } {
    const current = this.cartItems.value;
    const item = current.find(i => i.id === itemId);
    if (!item) {
      return { success: false, message: 'Artikal nije pronađen.' };
    }
    if (item.status !== 'pristiglo') {
      return { success: false, message: 'Možeš obrisati samo pristigle igračke.' };
    }
    const updated = current.filter(i => i.id !== itemId);
    this.cartItems.next(updated);
    this.saveToStorage();
    return { success: true, message: 'Igračka je uklonjena iz korpe.' };
  }

  clearCart(): void {
    this.cartItems.next([]);
    localStorage.removeItem('cartItems');
  }
}
