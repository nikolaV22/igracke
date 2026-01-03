import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-owl-helper',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './owl-helper.html',
  styleUrl: './owl-helper.scss'
})
export class OwlHelperComponent {
  @Input() message = 'Dobrodosao, mladi citaoce!';
  @Input() showBubble = true;
}
