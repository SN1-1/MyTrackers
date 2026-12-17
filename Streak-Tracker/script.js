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
function renderStreaks() {
  checkExpiredStreaks();
  streakGrid.innerHTML = "";

  streaks.forEach((item, index) => {
    const isActive = item.count > 0;
    const card = document.createElement("article");
    card.className = "card";
    card.style.cursor = "pointer";
    card.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <h3>${item.title}</h3>
        <span class="fire-icon ${isActive ? "" : "fire-dimmed"}">🔥</span>
      </div>
      <p style="font-size:22px; margin:8px 0;"><strong>Streak: ${item.count}</strong></p>
      <p style="color:#bbbbbb; margin:0;">Best Streak: ${item.best}</p>
      <p style="font-size:13px; color:#888888; margin-top:10px;">Click card to add +1</p>
      <button type="button" class="delete-streak-btn" style="background:#444444; font-size: 13px; padding: 6px 12px;"> Delete </button>
    `;
    // delete but doesn't trigger +1 streak
     card.querySelector(".delete-streak-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      streaks.splice(index, 1);
      localStorage.setItem("dailyStreaks", JSON.stringify(streaks));
      renderStreaks();
    });

    card.addEventListener("click", () => {
      const todayReset = new Date();
      todayReset.setHours(0, 0, 0, 0);

      // Stop if already clicked since today's reset time
      if (item.lastClicked && item.lastClicked >= todayReset.getTime()) {
        alert("You already checked in for this habit today!");
        return;
      }

      item.count += 1;
      if (item.count > item.best) {
        item.best = item.count;
      }
      item.lastClicked = Date.now();
      localStorage.setItem("dailyStreaks", JSON.stringify(streaks));
      renderStreaks();
    });

    streakGrid.appendChild(card);
  });
}

document.querySelector("#addStreakBtn").addEventListener("click", () => {
  const input = document.querySelector("#newStreakTitle");
  const title = input.value.trim();
  if (!title) return;

  streaks.push({ title, count: 0, best: 0, lastClicked: null });
  localStorage.setItem("dailyStreaks", JSON.stringify(streaks));
  input.value = "";
  renderStreaks();
});

renderStreaks();
