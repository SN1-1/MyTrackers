const games = JSON.parse(localStorage.getItem("gamesList"))|| [];

const gameGrid = document.querySelector("#gameGrid");
const gameSearch = document.querySelector("#gameSearch");
const addGameModal = document.querySelector("#addGameModal");
const gameDetailModal = document.querySelector("#gameDetailModal");
let selectedGameIndex = null; 

function renderGames(filter = "") {
  gameGrid.innerHTML = "";
  games.forEach((game, index) => {
    if (!game.title.toLowerCase().includes(filter.toLowerCase())) return;
    const card = document.createElement("article");
    card.className = "card";
    card.style.cursor = "pointer";
    card.innerHTML = `<img src="${game.img}" alt="${game.title}"><h3>${game.title}</h3><p>${game.desc}</p>`;

    // Open detail modal when clicking a game card
    card.addEventListener("click", () => {
      selectedGameIndex = index; // <-- Update it when clicked!
      document.querySelector("#gDetailImg").src = game.img;
      document.querySelector("#gDetailTitle").textContent = game.title;
      document.querySelector("#gDetailDesc").textContent = game.desc;
      gameDetailModal.classList.remove("hidden");
    });

    gameGrid.appendChild(card);
  });
}
  //delete button 
  document.querySelector("#deleteGameBtn").addEventListener("click", () => {
  if (selectedGameIndex === null) return;
  games.splice(selectedGameIndex, 1);
  localStorage.setItem("gamesList", JSON.stringify(games));
  selectedGameIndex = null;
  gameDetailModal.classList.add("hidden");
  renderGames(gameSearch.value);
});
 
// Open & close modals
document.querySelector("#openAddGameBtn").addEventListener("click", () => addGameModal.classList.remove("hidden"));
document.querySelector("#closeAddGameBtn").addEventListener("click", () => addGameModal.classList.add("hidden"));
document.querySelector("#closeGameDetailBtn").addEventListener("click", () => gameDetailModal.classList.add("hidden"));
  

// form submission jpeg
document.querySelector("#gameForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.querySelector("#gameTitle").value.trim();
  const desc = document.querySelector("#gameDesc").value.trim();
  const fileInput = document.querySelector("#gameImg");

  const saveGame = (imgSrc) => {
    games.push({ title, desc, img: imgSrc });
    localStorage.setItem("gamesList", JSON.stringify(games));
    renderGames(gameSearch.value);
    e.target.reset();
    addGameModal.classList.add("hidden");
  }; 

  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = () => saveGame(reader.result);
    reader.readAsDataURL(fileInput.files[0]);
  } else {
        saveGame("https://placehold.co/300x180/1a1a1a/ff4d4d.png?text=" + encodeURIComponent(title));
  }
});


// Filter games while you type
gameSearch.addEventListener("input", () => renderGames(gameSearch.value));

renderGames();
