using System;
using System.Collections.Generic;

namespace test.Models
{
    public class ChildProfile
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string? ChildName { get; set; }
        public int Age { get; set; }
        public string? Diagnosis { get; set; }
        public DateTime DateOfBirth { get; set; }
        public string? ProfileImageUrl { get; set; }
        public DateTime CreatedDate { get; set; }
        public List<GameResult> GameResults { get; set; } = new List<GameResult>();
        public List<SkillProgress> SkillProgress { get; set; } = new List<SkillProgress>();
    }
}
