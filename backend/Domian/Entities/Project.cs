namespace finalproject.Domian.Entities
{
    public class Project
    {
        public string ProjectName { get; set; } = string.Empty;


        public string? ClientName { get; set; }


        public int Capacity { get; set; }


        public DateTime StartDate { get; set; }



        public DateTime EndDate { get; set; }



        public string? ProjectStatus { get; set; } = "Active";

    }
}
