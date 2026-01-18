using System.ComponentModel.DataAnnotations;

namespace ExamManager.API.Models
{
    public class Room
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required]
        [MaxLength(100)]
        public string Name { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string Building { get; set; } = string.Empty;

        [Required]
        public int Floor { get; set; }

        [Required]
        public int Capacity { get; set; }

        public bool HasProjector { get; set; }

        // Navigation properties
        public virtual ICollection<Exam> Exams { get; set; } = new List<Exam>();
    }
}
