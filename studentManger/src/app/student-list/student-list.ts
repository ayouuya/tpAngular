import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgFor, NgIf, CommonModule } from '@angular/common';
import { StudentCard } from '../student-card/student-card';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, NgFor, NgIf, StudentCard],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentListComponent {
  @Input() students: any[] = []; // Reçoit la liste des étudiants du parent
  @Input() selectedStudentId: number | null = null; // Reçoit l'ID de l'étudiant sélectionné

  @Output() studentSelected = new EventEmitter<any>();
  @Output() studentDeleted = new EventEmitter<number>();

  onStudentSelected(student: any): void {
    console.log('👆 StudentListComponent: Émission de "studentSelected" pour:', student.name);
    this.studentSelected.emit(student);
  }

  onStudentDeleted(id: number): void {
    console.log('💥 StudentListComponent: Émission de "studentDeleted" pour l\'ID:', id);
    this.studentDeleted.emit(id);
  }
}