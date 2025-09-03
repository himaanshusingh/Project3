const DATA = [
  {
    id: 1,
    name: "Margherita",
    price: 11.99,
    tag: "pizza",
    rating: 5,
    img: "https://images.unsplash.com/photo-1548365328-9f547fb095de?q=80&w=1200&auto=format&fit=crop",
    desc: "Tomato, mozzarella & basil.",
  },
  {
    id: 2,
    name: "Pepperoni",
    price: 13.49,
    tag: "pizza",
    rating: 4,
    img: "https://images.unsplash.com/photo-1604068549290-de188494bbae?q=80&w=1200&auto=format&fit=crop",
    desc: "Classic pepperoni & cheese.",
  },
  {
    id: 3,
    name: "BBQ Chicken",
    price: 14.99,
    tag: "pizza",
    rating: 4,
    img: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1200&auto=format&fit=crop",
    desc: "Smoky BBQ sauce & chicken.",
  },
  {
    id: 4,
    name: "Gourmet Burger",
    price: 12.99,
    tag: "burger",
    rating: 5,
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
    desc: "Beef patty, fresh veggies.",
  },
  {
    id: 5,
    name: "Cheese Burger",
    price: 10.49,
    tag: "burger",
    rating: 4,
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop",
    desc: "Cheddar, onions & pickle.",
  },
  {
    id: 6,
    name: "Alfredo Pasta",
    price: 10.99,
    tag: "pasta",
    rating: 4,
    img: "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=1200&auto=format&fit=crop",
    desc: "Creamy garlic alfredo sauce.",
  },
  {
    id: 7,
    name: "Pesto Pasta",
    price: 11.49,
    tag: "pasta",
    rating: 4,
    img: "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=1200&auto=format&fit=crop",
    desc: "Basil pesto & parmesan.",
  },
  {
    id: 8,
    name: "Tiramisu",
    price: 6.99,
    tag: "dessert",
    rating: 5,
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476e?q=80&w=1200&auto=format&fit=crop",
    desc: "Coffee-flavoured classic.",
  },
  {
    id: 9,
    name: "Chocolate Cake",
    price: 5.99,
    tag: "dessert",
    rating: 5,
    img: "https://images.unsplash.com/photo-1605478042810-8dc83de0f4b1?q=80&w=1200&auto=format&fit=crop",
    desc: "Rich & moist chocolate.",
  },
  {
    id: 10,
    name: "Lemonade",
    price: 3.49,
    tag: "drinks",
    rating: 4,
    img: "https://images.unsplash.com/photo-1523365280197-f1783db9fe62?q=80&w=1200&auto=format&fit=crop",
    desc: "Refreshing summer drink.",
  },
  {
    id: 11,
    name: "Iced Coffee",
    price: 3.99,
    tag: "drinks",
    rating: 4,
    img: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1200&auto=format&fit=crop",
    desc: "Cold brew over ice.",
  },
];

function stars(n = 0) {
  return `<span class="stars">${"★".repeat(n)}${"☆".repeat(5 - n)}</span>`;
}

function card({ id, name, price, tag, rating, img, desc }) {
  return `
          <article class="menu-card" data-tag="${tag}">
            <figure class="menu-img">
              <img src="${img}" alt="${name}" loading="lazy"/>
              <figcaption class="pill">${tag}</figcaption>
            </figure>
            <div class="menu-info">
              <div class="menu-title"><h3>${name}</h3><span class="price">$${price.toFixed(
    2
  )}</span></div>
              <p class="menu-desc">${desc}</p>
              <div class="menu-actions">
                <div class="rating">${stars(rating)}</div>
                <button class="btn btn-primary add-to-cart" data-id="${id}">Add</button>
              </div>
            </div>
          </article>`;
}

function render(list) {
  const grid = document.getElementById("menu-grid");
  grid.innerHTML = list.map(card).join("");
}

function filterBy(tag) {
  return tag === "all" ? DATA : DATA.filter((x) => x.tag === tag);
}

function searchBy(term) {
  const t = term.trim().toLowerCase();
  return DATA.filter(
    (x) => x.name.toLowerCase().includes(t) || x.desc.toLowerCase().includes(t)
  );
}

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("[data-header]");
  const mobileToggle = document.querySelector(".mobile-toggle");
  const navLinks = document.querySelector(".nav-links");
  const search = document.getElementById("menu-search");
  const chips = document.querySelectorAll(".chip");
  const year = document.getElementById("year");
  year.textContent = new Date().getFullYear();

  // Header effects
  const onScroll = () => {
    if (window.scrollY > 10) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile nav
  mobileToggle?.addEventListener("click", function () {
    const expanded = this.getAttribute("aria-expanded") === "true";
    this.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("open");
  });

  // Initial render
  render(DATA);

  // Filter chips
  chips.forEach((c) =>
    c.addEventListener("click", () => {
      chips.forEach((x) => x.classList.remove("active"));
      c.classList.add("active");
      search.value = "";
      render(filterBy(c.dataset.filter));
    })
  );

  // Search
  search.addEventListener("input", (e) => {
    const term = e.target.value;
    render(searchBy(term));
  });

  // Add to cart demo
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest(".add-to-cart");
    if (!btn) return;
    btn.classList.add("success");
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Added';
    setTimeout(() => {
      btn.classList.remove("success");
      btn.disabled = false;
      btn.textContent = "Add";
    }, 1200);
  });
});
