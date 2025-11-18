using Microsoft.AspNetCore.Mvc;
using test.Models;
using System.Collections.Generic;
using System.Linq;

namespace test.Controllers
{
    public class HomeController : Controller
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
                DateOfBirth = new System.DateTime(2018, 5, 15),
                ProfileImageUrl = "/images/child1.png",
                CreatedDate = System.DateTime.Now
            }
        };

        public IActionResult Index()
        {
            ViewBag.ChildName = _childProfiles.FirstOrDefault()?.ChildName ?? "Bé";
            return View();
        }
    }
}
