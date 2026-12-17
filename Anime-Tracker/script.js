const animeList = JSON.parse(localStorage.getItem("animeList")) || [];

const addModal = document.querySelector("#addAnimeModal");
const detailModal = document.querySelector("#detailModal");
const animeSearch = document.querySelector("#animeSearch");


function renderAnime(filterText = "") {
  document.querySelectorAll(".tier-items").forEach(row => row.innerHTML = "");

  animeList.forEach(show => {
    if (!show.name.toLowerCase().includes(filterText.toLowerCase())) return;

    const row = document.querySelector(`.tier-items[data-tier="${show.rank}"]`);
    if (!row) return;

    const chip = document.createElement("div");
    chip.className = "anime-chip";
    chip.innerHTML = `<img src="${show.img}" alt="${show.name}"><div><strong>${show.name}</strong></div>`;

    // Open detail popup when clicking an anime card
    chip.addEventListener("click", () => {
      document.querySelector("#detailImg").src = show.img;
      document.querySelector("#detailTitle").textContent = show.name;
      document.querySelector("#detailRank").textContent = show.rank;
      document.querySelector("#detailWhy").textContent = show.why;
      detailModal.classList.remove("hidden");
    });

    row.appendChild(chip);
  });
}
// Open & close models
document.querySelector("#openAddAnimeBtn").addEventListener("click", () => addModal.classList.remove("hidden"));
document.querySelector("#closeAddAnimeBtn").addEventListener("click", () => addModal.classList.add("hidden"));
document.querySelector("#closeDetailBtn").addEventListener("click", () => detailModal.classList.add("hidden"));
