namespace LegalCaseManagement.Models
{
    public class Client
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Mobile { get; set; }

        public ICollection<Case>? Cases { get; set; }
    }
}
