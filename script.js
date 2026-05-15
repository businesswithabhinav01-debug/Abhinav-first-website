const menuItems = [
  { name: "पेड़ा", price: 20, category: "मिठाई", icon: "🍬" },
  { name: "रसगुल्ला", price: 15, category: "मिठाई", icon: "🥮" },
  { name: "गुलाब जामुन", price: 20, category: "मिठाई", icon: "🍯" },
  { name: "समोसा", price: 15, category: "नाश्ता", icon: "🥟" },
  { name: "कचौड़ी", price: 20, category: "नाश्ता", icon: "🫓" },
  { name: "छोले भटूरे", price: 80, category: "फास्ट फूड", icon: "🍛" },
  { name: "डोसा", price: 70, category: "फास्ट फूड", icon: "🥞" },
  { name: "चाय", price: 10, category: "पेय पदार्थ", icon: "☕" },
  { name: "लस्सी", price: 40, category: "पेय पदार्थ", icon: "🥛" }
];

const menuGrid = document.querySelector("#menuGrid");
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const emptyMessage = document.querySelector("#emptyMessage");

let selectedCategory = "all";

function renderMenu() {
  const searchText = searchInput.value.trim().toLowerCase();

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchText) || item.category.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  menuGrid.innerHTML = filteredItems.map((item) => `
    <article class="menu-item">
      <div class="item-details">
        <span class="item-icon" aria-hidden="true">${item.icon}</span>
        <div>
          <h3>${item.name}</h3>
          <p>${item.category}</p>
        </div>
      </div>
      <span class="price">₹${item.price}</span>
    </article>
  `).join("");

  emptyMessage.style.display = filteredItems.length === 0 ? "block" : "none";
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    selectedCategory = button.dataset.category;
    renderMenu();
  });
});

searchInput.addEventListener("input", renderMenu);

renderMenu();
