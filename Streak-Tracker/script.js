let streaks = JSON.parse(localStorage.getItem("dailyStreaks")) || [];

const streakGrid = document.querySelector("#streakGrid");

function checkExpiredStreaks() {
  // Set today's reset time to 12:00 AM (00:00:00)
  // Change 0 to another hour in 24-hour time if needed (e.g., 17 for 5:00 PM)
  const todayReset = new Date();
  todayReset.setHours(0, 0, 0, 0);

  // Subtract 1 day to get yesterday's reset cutoff
  const yesterdayReset = todayReset.getTime() - (24 * 60 * 60 * 1000);

  streaks.forEach(item => {
    // If the last click was BEFORE yesterday's reset time, you missed a full day
    if (item.lastClicked && item.lastClicked < yesterdayReset) {
      item.count = 0;
      item.lastClicked = null;
    }
  });
  localStorage.setItem("dailyStreaks", JSON.stringify(streaks));
}
