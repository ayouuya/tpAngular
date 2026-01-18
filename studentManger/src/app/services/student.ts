import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root' // rend le service accessible partout
})
export class StudentService {
  //  Liste initiale d'étudiants
  private students = [
    { id: 1, name: 'Ahmed Bennani', promo: '3A', email: 'ahmed@edu.ma' },
    { id: 2, name: 'Fatima Alaoui', promo: '3A', email: 'fatima@edu.ma' },
    { id: 3, name: 'Youssef Idrissi', promo: '4A', email: 'youssef@edu.ma' },
    { id: 4, name: 'Sara El Fassi', promo: '3A', email: 'sara@edu.ma' },
    { id: 5, name: 'Omar Ziani', promo: '4A', email: 'omar@edu.ma' }
  ];
// Initialisation du service
  constructor() {
    console.log('🧩 StudentService initialisé');
  }

  // Récupérer tous les étudiants
  getStudents(): any[] {
    return this.students;
  }

  //  Ajouter un étudiant
  addStudent(student: any): void {
    student.id = Date.now(); // génère un id unique
    this.students.push(student);
    console.log('✅ Étudiant ajouté :', student);
  }

  //  Supprimer un étudiant
  deleteStudent(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
    console.log(`🗑️ Étudiant supprimé (id=${id})`);
  }

  //  Rechercher des étudiants
  searchStudents(query: string): any[] {
    if (!query) return this.students;
    const lower = query.toLowerCase();
    return this.students.filter(s =>
      s.name.toLowerCase().includes(lower) ||
      s.email.toLowerCase().includes(lower)
    );
  }

  // Calculer les statistiques
  getStats(): any {
    return {
      total: this.students.length,
      promo3A: this.students.filter(s => s.promo === '3A').length,
      promo4A: this.students.filter(s => s.promo === '4A').length
    };
  }
}









