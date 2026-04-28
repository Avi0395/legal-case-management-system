namespace LegalCaseManagement.Models
{
    public class Lawyer
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Email { get; set; }

        public ICollection<CaseAssignment>? CaseAssignments { get; set; }

    }
}
