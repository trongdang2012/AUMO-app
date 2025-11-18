using System;

namespace test.Models
{
    public class SkillProgress
    {
        public int Id { get; set; }
        public int ChildProfileId { get; set; }
        public string? SkillName { get; set; }
        public int ProgressPercentage { get; set; }
        public int TotalGamesPlayed { get; set; }
        public double AverageScore { get; set; }
        public DateTime LastUpdated { get; set; }
        public ChildProfile? ChildProfile { get; set; }
    }
}
