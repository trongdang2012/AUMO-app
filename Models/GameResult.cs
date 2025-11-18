using System;

namespace test.Models
{
    public class GameResult
    {
        public int Id { get; set; }
        public int ChildProfileId { get; set; }
        public string? GameType { get; set; }
        public int Score { get; set; }
        public int MaxScore { get; set; }
        public int TimeSpent { get; set; }
        public DateTime PlayedDate { get; set; }
        public bool Completed { get; set; }
        public int Level { get; set; }
        public ChildProfile? ChildProfile { get; set; }
    }
}
