// stats.component.ts
import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [NgIf],
  templateUrl: './stats-component.html',
  styleUrl: './stats-component.css'
})
export class StatsComponent {
  @Input() stats: any = { total: 0, promo3A: 0, promo4A: 0 };
}