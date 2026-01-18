import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { NgIf, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [CommonModule, NgIf, FormsModule],
  templateUrl: './student-detail.html',
  styleUrl: './student-detail.css'
})
export class StudentDetailComponent implements OnChanges {
  @Input() student: any | null = null;
  editMode: boolean = false;
  
  ngOnChanges(changes: SimpleChanges): void { // Détecte les changements sur l'entrée 'student'
    if (changes['student'] && this.student) {
      console.log('🔄 StudentDetailComponent: Nouvel étudiant affiché ou mis à jour:', this.student.name);
      this.editMode = false; // Quitter le mode édition si l'étudiant change
    }
  }
  
  toggleEdit(): void {
    this.editMode = !this.editMode;
    console.log(`✏️ Mode édition pour ${this.student?.name}: ${this.editMode ? 'activé' : 'désactivé'}.`);
  }
}