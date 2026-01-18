using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExamManager.API.Models
{
    public class Exam
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required]
        [MaxLength(200)]
        public string Module { get; set; } = string.Empty;

        [Required]
        public DateTime Date { get; set; }

        [Required]
        [MaxLength(10)]
        public string StartTime { get; set; } = string.Empty;

        [Required]
        [MaxLength(10)]
        public string EndTime { get; set; } = string.Empty;

        [Required]
        public string RoomId { get; set; } = string.Empty;

        [Required]
        public int StudentCount { get; set; }

        [MaxLength(500)]
        public string? Description { get; set; }

        // Navigation properties
        [ForeignKey("RoomId")]
        public virtual Room? Room { get; set; }

        public virtual ICollection<ExamInvigilator> ExamInvigilators { get; set; } = new List<ExamInvigilator>();
    }
}
