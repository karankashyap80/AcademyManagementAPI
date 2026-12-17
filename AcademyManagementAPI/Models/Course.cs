using System.ComponentModel.DataAnnotations;

namespace AcademyManagementAPI.Models
{
    public class Course
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [StringLength(100)]
        public string CourseName { get; set; } = string.Empty;

        public string? Description { get; set; }

        public int DurationMonths { get; set; }

        public decimal Fees { get; set; }

        public bool IsActive { get; set; } = true;
    }
}