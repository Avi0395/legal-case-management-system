using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace LegalCaseManagement.Models
{
    public class Case
    {
        public int Id { get; set; }

        [Required]
        public string Title { get; set; } = string.Empty;

        public string? Description { get; set; }

        [Required]
        public string Status { get; set; } = "Open";

        public DateTime CreatedOn { get; set; } = DateTime.Now;

        public DateTime? ModifiedOn { get; set; }

        [Required]
        public int ClientId { get; set; }


        public Client? Client { get; set; }

        public ICollection<CaseAssignment>? CaseAssignments { get; set; }
    }
}