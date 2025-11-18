using Microsoft.AspNetCore.Mvc;
using test.Models;
using System;
using System.Collections.Generic;
using System.Linq;

namespace test.Controllers
{
    public class GameController : Controller
    {
        private static List<GameResult> _gameResults = new List<GameResult>();

        public IActionResult FineMоtor()
        {
            return View();
        }

        public IActionResult GrossMotor()
        {
            return View();
        }

        public IActionResult Sensory()
        {
            return View();
        }

        public IActionResult Test()
        {
            return View();
        }

        public IActionResult LevelComplete(string gameType, int score, int maxScore)
        {
            ViewBag.GameType = gameType;
            ViewBag.Score = score;
            ViewBag.MaxScore = maxScore;
            ViewBag.Percentage = (score * 100) / maxScore;

            var childId = HttpContext.Session.GetInt32("ChildId") ?? 1;
            var gameResult = new GameResult
            {
                ChildProfileId = childId,
                GameType = gameType,
                Score = score,
                MaxScore = maxScore,
                PlayedDate = DateTime.Now,
                Completed = true,
                TimeSpent = 0,
                Level = 1
            };
            _gameResults.Add(gameResult);

            return View();
        }

        [HttpPost]
        public IActionResult SaveGameResult(string gameType, int score, int maxScore, int timeSpent)
        {
            var childId = HttpContext.Session.GetInt32("ChildId") ?? 1;
            var gameResult = new GameResult
            {
                ChildProfileId = childId,
                GameType = gameType,
                Score = score,
                MaxScore = maxScore,
                TimeSpent = timeSpent,
                PlayedDate = DateTime.Now,
                Completed = true,
                Level = 1
            };
            _gameResults.Add(gameResult);
            return Json(new { success = true, message = "Kết quả đã được lưu" });
        }

        public IActionResult GetGameResults()
        {
            return Json(_gameResults);
        }
    }
}
