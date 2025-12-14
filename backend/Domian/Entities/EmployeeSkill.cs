namespace finalproject.Domian.Entities

{
    public class EmployeeSkill
    {
        public int EmployeeID { get; set; }
        public int SkillID { get; set; }

        // Navigation
        public Employee? Employee { get; set; }
        public Skill? Skill { get; set; }
    }
}
