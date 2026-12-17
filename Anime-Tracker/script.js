const animeList = JSON.parse(localStorage.getItem("animeList")) || [];

const addModal = document.querySelector("#addAnimeModal");
const detailModal = document.querySelector("#detailModal");
const animeSearch = document.querySelector("#animeSearch");
let selectedAnimeIndex = null;


function renderAnime(filterText = "") {
  document.querySelectorAll(".tier-items").forEach(row => row.innerHTML = "");

  animeList.forEach((show, index) => {
     if (!show.name.toLowerCase().includes(filterText.toLowerCase())) return;

    const row = document.querySelector(`.tier-items[data-tier="${show.rank}"]`);
    if (!row) return;

    const chip = document.createElement("div");
    chip.className = "anime-chip";
    chip.innerHTML = `<img src="${show.img}" alt="${show.name}"><div><strong>${show.name}</strong></div>`;

    // Open detail popup when clicking an anime card
    chip.addEventListener("click", () => {
      selectedAnimeIndex = index;
      document.querySelector("#detailImg").src = show.img;
      document.querySelector("#detailTitle").textContent = show.name;
      document.querySelector("#detailRank").textContent = show.rank;
      document.querySelector("#detailWhy").textContent = show.why;
      detailModal.classList.remove("hidden");
    });

    row.appendChild(chip);
  });
}
document.querySelector("#deleteAnimeBtn").addEventListener("click", () => {
  if (selectedAnimeIndex === null) return;
  animeList.splice(selectedAnimeIndex, 1);
  localStorage.setItem("animeList", JSON.stringify(animeList));
  selectedAnimeIndex = null;
  detailModal.classList.add("hidden");
  renderAnime(animeSearch.value);
});

// Open & close models
document.querySelector("#openAddAnimeBtn").addEventListener("click", () => addModal.classList.remove("hidden"));
document.querySelector("#closeAddAnimeBtn").addEventListener("click", () => addModal.classList.add("hidden"));
document.querySelector("#closeDetailBtn").addEventListener("click", () => detailModal.classList.add("hidden"));

// Handle form submission, can use png
document.querySelector("#animeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.querySelector("#animeName").value.trim();
  const rank = document.querySelector("#animeRank").value;
  const why = document.querySelector("#animeWhy").value.trim();
  const fileInput = document.querySelector("#animeImg");

  const saveShow = (imgSrc) => {
    animeList.push({ name, rank, why, img: imgSrc });
    localStorage.setItem("animeList", JSON.stringify(animeList));
    renderAnime(animeSearch.value);
    e.target.reset();
    addModal.classList.add("hidden");
  };

  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = () => saveShow(reader.result);
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    saveShow("https://placehold.co/300x200/1a1a1a/ff4d4d.png?text=" + encodeURIComponent(name));
  }
});
// Filter anime cards while you type
animeSearch.addEventListener("input", () => renderAnime(animeSearch.value));

renderAnime();
