import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentManagerComponent } from './student-manager/student-manager';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, StudentManagerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 
}