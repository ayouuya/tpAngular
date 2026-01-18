using System.ComponentModel.DataAnnotations;

namespace ExamManager.API.Models
{
    public class User
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required]
        [MaxLength(100)]
        public string Username { get; set; } = string.Empty;

        [Required]
        [MaxLength(200)]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        [MaxLength(20)]
        public string Role { get; set; } = "TEACHER"; // ADMIN, TEACHER

        [Required]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
