using ExamManager.API.Models;
using Microsoft.EntityFrameworkCore;

namespace ExamManager.API.Data
{
    public class ExamManagerDbContext : DbContext
    {
        public ExamManagerDbContext(DbContextOptions<ExamManagerDbContext> options)
            : base(options)
        {
        }

        public DbSet<Exam> Exams { get; set; }
        public DbSet<Room> Rooms { get; set; }
        public DbSet<Invigilator> Invigilators { get; set; }
        public DbSet<ExamInvigilator> ExamInvigilators { get; set; }
        public DbSet<User> Users { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure Exam entity
            modelBuilder.Entity<Exam>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Module).IsRequired();
                entity.Property(e => e.Date).IsRequired();
                
                entity.HasOne(e => e.Room)
                    .WithMany(r => r.Exams)
                    .HasForeignKey(e => e.RoomId)
                    .OnDelete(DeleteBehavior.Restrict);
            });

            // Configure Room entity
            modelBuilder.Entity<Room>(entity =>
            {
                entity.HasKey(r => r.Id);
                entity.Property(r => r.Name).IsRequired();
            });

            // Configure Invigilator entity
            modelBuilder.Entity<Invigilator>(entity =>
            {
                entity.HasKey(i => i.Id);
                entity.Property(i => i.Email).IsRequired();
                entity.HasIndex(i => i.Email).IsUnique();
            });

            // Configure ExamInvigilator (Many-to-Many)
            modelBuilder.Entity<ExamInvigilator>(entity =>
            {
                entity.HasKey(ei => ei.Id);
                
                entity.HasOne(ei => ei.Exam)
                    .WithMany(e => e.ExamInvigilators)
                    .HasForeignKey(ei => ei.ExamId)
                    .OnDelete(DeleteBehavior.Cascade);

                entity.HasOne(ei => ei.Invigilator)
                    .WithMany(i => i.ExamInvigilators)
                    .HasForeignKey(ei => ei.InvigilatorId)
                    .OnDelete(DeleteBehavior.Cascade);

                entity.HasIndex(ei => new { ei.ExamId, ei.InvigilatorId }).IsUnique();
            });

            // Configure User entity
            modelBuilder.Entity<User>(entity =>
            {
                entity.HasKey(u => u.Id);
                entity.Property(u => u.Username).IsRequired();
                entity.HasIndex(u => u.Username).IsUnique();
                entity.HasIndex(u => u.Email).IsUnique();
            });
        }
    }
}
