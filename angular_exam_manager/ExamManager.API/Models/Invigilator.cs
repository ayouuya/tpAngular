using System.ComponentModel.DataAnnotations;

namespace ExamManager.API.Models
{
    public class Invigilator
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required]
        [MaxLength(100)]
        public string FirstName { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string LastName { get; set; } = string.Empty;

        [Required]
        [MaxLength(200)]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        [MaxLength(150)]
        public string Department { get; set; } = string.Empty;

        public bool Available { get; set; } = true;

        // Navigation properties
        public virtual ICollection<ExamInvigilator> ExamInvigilators { get; set; } = new List<ExamInvigilator>();
    }
}
