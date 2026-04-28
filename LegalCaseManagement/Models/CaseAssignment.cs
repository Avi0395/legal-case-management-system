using LegalCaseManagement.Models;
using System.Text.Json.Serialization;

public class CaseAssignment
{
    public int Id { get; set; }

    public int CaseId { get; set; }

    [JsonIgnore]   // 🔥 important
    public Case? Case { get; set; }

    public int LawyerId { get; set; }

    [JsonIgnore]   // 🔥 important
    public Lawyer? Lawyer { get; set; }

    public DateTime AssignedDate { get; set; } = DateTime.Now;
}