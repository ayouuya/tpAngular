import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {
  @Output() studentAdded = new EventEmitter<any>();
  newStudent = { name: '', email: '', promo: '3A' };
  
  getProgressPercentage(): number {
    let progress = 0;
    if (this.newStudent.name) progress += 50;
    if (this.newStudent.email) progress += 50;
    return progress;
  }
  
  onSubmit(): void {
    if (!this.newStudent.name || !this.newStudent.email) {
      console.log('❌ StudentFormComponent: Nom et email sont requis.');
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }
    console.log('📤 StudentFormComponent: Émission de l\'événement "studentAdded".');
    this.studentAdded.emit({ ...this.newStudent, id: Date.now() }); // Ajout d'un ID temporaire
    this.newStudent = { name: '', email: '', promo: '3A' };
  }
  
  resetForm(): void {
    this.newStudent = { name: '', email: '', promo: '3A' };
  }
}
