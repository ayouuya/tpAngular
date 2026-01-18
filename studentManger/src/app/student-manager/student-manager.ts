import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { StudentForm } from '../student-form/student-form';
import { StudentDetailComponent } from '../student-detail/student-detail';
import { StatsComponent } from '../stats-component/stats-component';
import { SearchBarComponent } from '../search-bar/search-bar';
import { StudentListComponent } from '../student-list/student-list';
import { StudentService } from '../services/student';

@Component({
  selector: 'app-student-manager',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NgIf,
    StudentForm,
    StudentListComponent,
    StudentDetailComponent,
    SearchBarComponent,
    StatsComponent
  ],
  templateUrl: './student-manager.html',
  styleUrl: './student-manager.css'
})
export class StudentManagerComponent implements OnInit, OnDestroy {
  
  // 🧠 Données utilisées dans le composant
  students: any[] = [];
  filteredStudents: any[] = [];
  selectedStudent: any | null = null;
  selectedStudentId: number | null = null;
  searchQuery: string = '';
  showForm: boolean = false; // Pour afficher/masquer le formulaire

  // 💉 injection simple
  constructor(private studentService: StudentService) {}

  // 🚀 Au démarrage
  ngOnInit(): void {
    console.log('🚀 StudentManagerComponent initialisé.');
    this.loadStudents();
  }

  // 📦 Charger les étudiants depuis le service
  loadStudents(): void {
    this.students = this.studentService.getStudents();
    this.filteredStudents = this.students;
    console.log(`✅ ${this.students.length} étudiants chargés depuis le service.`);
  }

  // ➕ Quand un étudiant est ajouté
  onStudentAdded(student: any): void {
    this.studentService.addStudent(student);
    this.loadStudents();
  }

  // 👆 Quand un étudiant est sélectionné
  onStudentSelected(student: any): void {
    this.selectedStudent = student;
    this.selectedStudentId = student.id;
    console.log('👂 Étudiant sélectionné :', student.name);
  }

  // 🗑️ Quand un étudiant est supprimé
  onStudentDeleted(id: number): void {
    this.studentService.deleteStudent(id);
    this.loadStudents();
    if (this.selectedStudent?.id === id) {
      this.selectedStudent = null;
      this.selectedStudentId = null;
    }
  }

  // 🔎 Recherche
  onSearchChanged(query: string): void {
    this.searchQuery = query;
    this.filteredStudents = this.studentService.searchStudents(query);
  }

  // 📊 Statistiques
  get studentStats(): any {
    return this.studentService.getStats();
  }

  // 💾 À la fermeture
  ngOnDestroy(): void {
    console.log('💾 StudentManagerComponent détruit.');
  }
}
