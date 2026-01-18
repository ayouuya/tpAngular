import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TestAffichage } from './test-affichage/test-affichage';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TestAffichage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('rjxTest');
}
