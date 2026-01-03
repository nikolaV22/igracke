import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ToyType, TargetGroup, TOY_TYPE_NAMES, TARGET_GROUP_NAMES } from '../../interfaces';
import { ToyFilter } from '../../services/toy.service';

@Component({
  selector: 'app-search-filter',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './search-filter.html',
  styleUrl: './search-filter.scss'
})
export class SearchFilterComponent {
  @Output() filterChange = new EventEmitter<ToyFilter>();
  @Output() filterReset = new EventEmitter<void>();

  filter: ToyFilter = {};

  toyTypes = Object.entries(TOY_TYPE_NAMES).map(([value, label]) => ({ value, label }));
  targetGroups = Object.entries(TARGET_GROUP_NAMES).map(([value, label]) => ({ value, label }));

  onFilterChange(): void {
    this.filterChange.emit(this.filter);
  }

  onReset(): void {
    this.filter = {};
    this.filterReset.emit();
    this.filterChange.emit({});
  }
}
