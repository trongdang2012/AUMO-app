using Microsoft.AspNetCore.Mvc;
using test.Models;
using System;
using System.Collections.Generic;
using System.Linq;

namespace test.Controllers
{
    public class DashboardController : Controller
    {
        private static List<ChildProfile> _childProfiles = new List<ChildProfile>
        {
            new ChildProfile
            {
                Id = 1,
                UserId = 1,
                ChildName = "Tuấn Anh",
                Age = 6,
                Diagnosis = "Autism Spectrum Disorder",
                DateOfBirth = new DateTime(2018, 5, 15),
                ProfileImageUrl = "/images/child1.png",
                CreatedDate = DateTime.Now,
                SkillProgress = new List<SkillProgress>
                {
                    new SkillProgress { Id = 1, SkillName = "Vận động tinh", ProgressPercentage = 75, TotalGamesPlayed = 15, AverageScore = 8.5 },
                    new SkillProgress { Id = 2, SkillName = "Vận động thô", ProgressPercentage = 60, TotalGamesPlayed = 10, AverageScore = 7.2 },
                    new SkillProgress { Id = 3, SkillName = "Giác quan", ProgressPercentage = 85, TotalGamesPlayed = 12, AverageScore = 9.0 }
                }
            }
        };

        public IActionResult Index()
        {
            var childId = HttpContext.Session.GetInt32("ChildId") ?? 1;
            var child = _childProfiles.FirstOrDefault(c => c.Id == childId);
            return View(child ?? _childProfiles.FirstOrDefault());
        }

        public IActionResult ParentDashboard()
        {
            var children = _childProfiles;
            return View(children);
        }

        public IActionResult TeacherDashboard()
        {
            var children = _childProfiles;
            return View(children);
        }

        public IActionResult ChildDetail(int id)
        {
            var child = _childProfiles.FirstOrDefault(c => c.Id == id);
            return View(child);
        }
    }
}
