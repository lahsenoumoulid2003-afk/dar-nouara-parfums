// Loads the collection from perfumes.json, lists it, and shows the selected
// perfume in the bottle. Edit perfumes.json to change the perfumes.

const list = document.getElementById("perfume-list");
const filterButtons = document.querySelectorAll(".filters button");
let perfumes = [];
let selectedId = null;

const formatPrice = (mad) => `${mad} MAD`;

function showPerfume(p) {
  selectedId = p.id;
  document.documentElement.style.setProperty("--scent", p.color);
  document.getElementById("label-name").textContent = p.name;
  document.getElementById("detail-name").textContent = p.name;
  document.getElementById("detail-story").textContent = p.story;
  document.getElementById("note-top").textContent = p.top;
  document.getElementById("note-heart").textContent = p.heart;
  document.getElementById("note-base").textContent = p.base;
  document.getElementById("detail-price").textContent = `${p.size} · ${formatPrice(p.price)}`;

  list.querySelectorAll(".perfume").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.id === p.id));
  });
}

function renderList(family) {
  const shown = family === "tous" ? perfumes : perfumes.filter((p) => p.family === family);
  list.innerHTML = "";

  shown.forEach((p) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "perfume";
    btn.dataset.id = p.id;
    btn.setAttribute("aria-pressed", String(p.id === selectedId));
    btn.innerHTML = `
      <span class="drop" style="--c:${p.color}" aria-hidden="true"></span>
      <span>
        <span class="perfume-name"></span>
        <span class="perfume-heart"></span>
      </span>
      <span class="perfume-price"></span>`;
    btn.querySelector(".perfume-name").textContent = p.name;
    btn.querySelector(".perfume-heart").textContent = p.heart;
    btn.querySelector(".perfume-price").textContent = formatPrice(p.price);
    btn.addEventListener("click", () => {
      showPerfume(p);
      // On phones the bottle sits above the list, so bring it into view.
      if (window.matchMedia("(max-width: 820px)").matches) {
        document.querySelector(".showcase").scrollIntoView({ block: "start" });
      }
    });
    li.appendChild(btn);
    list.appendChild(li);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    renderList(button.dataset.family);
  });
});

fetch("perfumes.json")
  .then((res) => {
    if (!res.ok) throw new Error(res.status);
    return res.json();
  })
  .then((data) => {
    perfumes = data;
    renderList("tous");
    showPerfume(perfumes[0]);
  })
  .catch(() => {
    document.getElementById("load-error").hidden = false;
  });
