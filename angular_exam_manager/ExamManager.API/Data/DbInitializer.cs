using ExamManager.API.Models;

namespace ExamManager.API.Data
{
    public static class DbInitializer
    {
        public static async Task Initialize(ExamManagerDbContext context)
        {
            // Check if database is already seeded
            if (context.Exams.Any())
            {
                return;
            }

            // Seed Rooms
            var rooms = new Room[]
            {
                new Room { Id = "R1", Name = "Amphi A", Building = "Bâtiment Sciences", Floor = 1, Capacity = 200, HasProjector = true },
                new Room { Id = "R2", Name = "Salle 101", Building = "Bâtiment Informatique", Floor = 1, Capacity = 50, HasProjector = true },
                new Room { Id = "R3", Name = "Salle 205", Building = "Bâtiment Informatique", Floor = 2, Capacity = 30, HasProjector = false },
                new Room { Id = "R4", Name = "Amphi B", Building = "Bâtiment Sciences", Floor = 2, Capacity = 150, HasProjector = true },
                new Room { Id = "R5", Name = "Salle TP1", Building = "Bâtiment Informatique", Floor = 3, Capacity = 40, HasProjector = true }
            };
            await context.Rooms.AddRangeAsync(rooms);

            // Seed Invigilators
            var invigilators = new Invigilator[]
            {
                new Invigilator { Id = "I1", FirstName = "Jean", LastName = "Dupont", Email = "jean.dupont@university.fr", Department = "Informatique", Available = true },
                new Invigilator { Id = "I2", FirstName = "Marie", LastName = "Martin", Email = "marie.martin@university.fr", Department = "Mathématiques", Available = true },
                new Invigilator { Id = "I3", FirstName = "Pierre", LastName = "Bernard", Email = "pierre.bernard@university.fr", Department = "Informatique", Available = false },
                new Invigilator { Id = "I4", FirstName = "Sophie", LastName = "Dubois", Email = "sophie.dubois@university.fr", Department = "Physique", Available = true },
                new Invigilator { Id = "I5", FirstName = "Lucas", LastName = "Robert", Email = "lucas.robert@university.fr", Department = "Informatique", Available = true }
            };
            await context.Invigilators.AddRangeAsync(invigilators);

            // Seed Users
            var users = new User[]
            {
                new User { Id = "U1", Username = "admin", Email = "admin@university.fr", Role = "ADMIN" },
                new User { Id = "U2", Username = "teacher1", Email = "teacher1@university.fr", Role = "TEACHER" },
                new User { Id = "U3", Username = "teacher2", Email = "teacher2@university.fr", Role = "TEACHER" }
            };
            await context.Users.AddRangeAsync(users);

            // Seed Exams
            var exams = new Exam[]
            {
                new Exam 
                { 
                    Id = "E1", 
                    Module = "Programmation Web Avancée", 
                    Date = new DateTime(2025, 1, 15), 
                    StartTime = "09:00", 
                    EndTime = "11:00", 
                    RoomId = "R1", 
                    StudentCount = 120,
                    Description = "Examen final Angular + TypeScript"
                },
                new Exam 
                { 
                    Id = "E2", 
                    Module = "Bases de Données", 
                    Date = new DateTime(2025, 1, 18), 
                    StartTime = "14:00", 
                    EndTime = "16:00", 
                    RoomId = "R2", 
                    StudentCount = 45,
                    Description = "MySQL et conception de BD"
                },
                new Exam 
                { 
                    Id = "E3", 
                    Module = "Algorithmique", 
                    Date = new DateTime(2025, 1, 20), 
                    StartTime = "10:00", 
                    EndTime = "12:00", 
                    RoomId = "R3", 
                    StudentCount = 28,
                    Description = "Structures de données et complexité"
                },
                new Exam 
                { 
                    Id = "E4", 
                    Module = "Architecture Logicielle", 
                    Date = new DateTime(2025, 1, 22), 
                    StartTime = "08:30", 
                    EndTime = "11:30", 
                    RoomId = "R4", 
                    StudentCount = 95,
                    Description = "Design Patterns et Clean Architecture"
                },
                new Exam 
                { 
                    Id = "E5", 
                    Module = "Développement Mobile", 
                    Date = new DateTime(2025, 1, 25), 
                    StartTime = "13:00", 
                    EndTime = "15:00", 
                    RoomId = "R5", 
                    StudentCount = 35,
                    Description = "React Native et Flutter"
                }
            };
            await context.Exams.AddRangeAsync(exams);

            // Seed ExamInvigilators (associations)
            var examInvigilators = new ExamInvigilator[]
            {
                new ExamInvigilator { ExamId = "E1", InvigilatorId = "I1" },
                new ExamInvigilator { ExamId = "E1", InvigilatorId = "I2" },
                new ExamInvigilator { ExamId = "E2", InvigilatorId = "I4" },
                new ExamInvigilator { ExamId = "E3", InvigilatorId = "I1" },
                new ExamInvigilator { ExamId = "E4", InvigilatorId = "I2" },
                new ExamInvigilator { ExamId = "E4", InvigilatorId = "I5" },
                new ExamInvigilator { ExamId = "E5", InvigilatorId = "I5" }
            };
            await context.ExamInvigilators.AddRangeAsync(examInvigilators);

            await context.SaveChangesAsync();
        }
    }
}
