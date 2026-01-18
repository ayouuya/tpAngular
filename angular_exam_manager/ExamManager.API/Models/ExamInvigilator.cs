using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ExamManager.API.Models
{
    /// <summary>
    /// Table de liaison entre Exam et Invigilator (relationMany-to-Many)
    /// </summary>
    public class ExamInvigilator
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public string ExamId { get; set; } = string.Empty;

        [Required]
        public string InvigilatorId { get; set; } = string.Empty;

        // Navigation properties
        [ForeignKey("ExamId")]
        public virtual Exam Exam { get; set; } = null!;

        [ForeignKey("InvigilatorId")]
        public virtual Invigilator Invigilator { get; set; } = null!;
    }
}
