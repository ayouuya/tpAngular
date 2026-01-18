import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgIf, NgClass, NgFor, CommonModule } from '@angular/common'; // NgIf et NgClass pour le template


@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [CommonModule, NgClass], 
  templateUrl: './student-card.html',
  styleUrl: './student-card.css'
})
export class StudentCard{
  @Input() student: any | null = null; // Reçoit l'objet étudiant du parent
  @Input() isSelected: boolean = false; 
  // Reçoit l'état de sélection du parent
  @Output() selected = new EventEmitter<any>(); // Émet l'étudiant sélectionné
  @Output() deleted = new EventEmitter<number>(); // Émet l'ID de l'étudiant à supprimer
  
  selectStudent(): void {
    console.log('👆 StudentCardComponent: Émission de l\'événement "selected" pour:', this.student.name);
    this.selected.emit(this.student); // Envoie l'objet étudiant complet au parent
  }
  
  deleteStudent(event: Event): void {
    event.stopPropagation(); // Empêche l'événement de clic sur la carte de se propager
    console.log('💥 StudentCardComponent: Émission de l\'événement "deleted" pour l\'ID:', this.student.id);
    this.deleted.emit(this.student.id); // Envoie seulement l'ID au parent
  }
}