const WHATSAPP_NUMBER = "919927717489";
const FREE_DELIVERY_MIN = 299; // Free delivery on orders ₹299 and above
const DELIVERY_CHARGE = 30;    // ₹30 fee for orders below ₹299


const menuItems = [
  // Veg Starter Tandoori
  { id: 1, name: "Paneer Malai Tikka", category: "Veg Starter Tandoori", isVeg: true, prices: { Regular: 290 } },
  { id: 2, name: "Paneer Tikka", category: "Veg Starter Tandoori", isVeg: true, prices: { Regular: 260 } },
  { id: 3, name: "Paneer Achari Tikka", category: "Veg Starter Tandoori", isVeg: true, prices: { Regular: 270 } },
  { id: 4, name: "Tandoori Mushroom", category: "Veg Starter Tandoori", isVeg: true, prices: { Regular: 280 } },
  { id: 5, name: "Soya Afghani Chaap", category: "Veg Starter Tandoori", isVeg: true, prices: { Regular: 240 } },
  { id: 6, name: "Soya Tandoori Chaap", category: "Veg Starter Tandoori", isVeg: true, prices: { Regular: 240 } },
  { id: 7, name: "Soya Achari Chaap", category: "Veg Starter Tandoori", isVeg: true, prices: { Regular: 240 } },
  { id: 8, name: "Dahi Ke Sholay", category: "Veg Starter Tandoori", isVeg: true, prices: { Regular: 230 } },
  { id: 9, name: "Tandoori Aloo", category: "Veg Starter Tandoori", isVeg: true, prices: { Regular: 250 } },
  { id: 10, name: "Hara Bhara Kebab", category: "Veg Starter Tandoori", isVeg: true, prices: { Regular: 260 } },
  { id: 11, name: "Veg Platter", category: "Veg Starter Tandoori", isVeg: true, prices: { Regular: 390 } },
  { id: 12, name: "Veg Seekh Kebab", category: "Veg Starter Tandoori", isVeg: true, prices: { Regular: 270 } },

  // Veg Main Course
  { id: 13, name: "Dal Fry", category: "Veg Main Course", isVeg: true, prices: { Regular: 180 } },
  { id: 14, name: "Dal Tadka", category: "Veg Main Course", isVeg: true, prices: { Regular: 190 } },
  { id: 15, name: "Dal Makhani", category: "Veg Main Course", isVeg: true, prices: { Regular: 250 } },
  { id: 16, name: "Shahi Paneer", category: "Veg Main Course", isVeg: true, prices: { Regular: 270 } },
  { id: 17, name: "Kadhai Paneer", category: "Veg Main Course", isVeg: true, prices: { Regular: 280 } },
  { id: 18, name: "Matar Paneer", category: "Veg Main Course", isVeg: true, prices: { Regular: 260 } },
  { id: 19, name: "Paneer Lababdar (37 Spl.)", category: "Veg Main Course", isVeg: true, prices: { Regular: 270 } },
  { id: 20, name: "Paneer Do Pyaza", category: "Veg Main Course", isVeg: true, prices: { Regular: 270 } },
  { id: 21, name: "Paneer Tikka Masala", category: "Veg Main Course", isVeg: true, prices: { Regular: 280 } },
  { id: 22, name: "Paneer Butter Masala (37 Spl.)", category: "Veg Main Course", isVeg: true, prices: { Regular: 280 } },
  { id: 23, name: "Paneer Pasanda (37 Spl.)", category: "Veg Main Course", isVeg: true, prices: { Regular: 280 } },
  { id: 24, name: "Paneer Taka Tak (37 Spl.)", category: "Veg Main Course", isVeg: true, prices: { Regular: 280 } },
  { id: 25, name: "Tawa Paneer", category: "Veg Main Course", isVeg: true, prices: { Regular: 270 } },
  { id: 26, name: "Palak Paneer", category: "Veg Main Course", isVeg: true, prices: { Regular: 280 } },
  { id: 27, name: "Malai Kofta", category: "Veg Main Course", isVeg: true, prices: { Regular: 280 } },
  { id: 28, name: "Paneer Bhurji", category: "Veg Main Course", isVeg: true, prices: { Regular: 260 } },
  { id: 29, name: "Mix Veg", category: "Veg Main Course", isVeg: true, prices: { Regular: 250 } },
  { id: 30, name: "Dum Aloo", category: "Veg Main Course", isVeg: true, prices: { Regular: 240 } },
  { id: 31, name: "Aloo Gobhi", category: "Veg Main Course", isVeg: true, prices: { Regular: 240 } },
  { id: 32, name: "Aloo Jeera", category: "Veg Main Course", isVeg: true, prices: { Regular: 230 } },
  { id: 33, name: "Mushroom Masala", category: "Veg Main Course", isVeg: true, prices: { Regular: 280 } },
  { id: 34, name: "Mushroom Do Pyaza", category: "Veg Main Course", isVeg: true, prices: { Regular: 280 } },
  { id: 35, name: "Matar Mushroom", category: "Veg Main Course", isVeg: true, prices: { Regular: 280 } },
  { id: 36, name: "Masala Chaap", category: "Veg Main Course", isVeg: true, prices: { Regular: 270 } },
  { id: 37, name: "Kadhai Chaap", category: "Veg Main Course", isVeg: true, prices: { Regular: 270 } },

  // Veg Chinese
  { id: 38, name: "Chilli Chaap", category: "Veg Chinese", isVeg: true, prices: { Regular: 190 } },
  { id: 39, name: "Veg Spring Roll", category: "Veg Chinese", isVeg: true, prices: { Regular: 170 } },
  { id: 40, name: "Chilli Potato", category: "Veg Chinese", isVeg: true, prices: { Regular: 180 } },
  { id: 41, name: "Honey Chilli Potato", category: "Veg Chinese", isVeg: true, prices: { Regular: 200 } },
  { id: 42, name: "Chilli Paneer (Dry)", category: "Veg Chinese", isVeg: true, prices: { Regular: 240 } },
  { id: 43, name: "Chilli Paneer (Gravy)", category: "Veg Chinese", isVeg: true, prices: { Regular: 280 } },
  { id: 44, name: "Veg Manchurian (Dry)", category: "Veg Chinese", isVeg: true, prices: { Regular: 180 } },
  { id: 45, name: "Veg Manchurian (Gravy)", category: "Veg Chinese", isVeg: true, prices: { Regular: 240 } },
  { id: 46, name: "Chilli Mushroom", category: "Veg Chinese", isVeg: true, prices: { Regular: 250 } },
  { id: 47, name: "Crispy Chilli Veg", category: "Veg Chinese", isVeg: true, prices: { Regular: 240 } },
  { id: 48, name: "Veg Salt & Pepper", category: "Veg Chinese", isVeg: true, prices: { Regular: 240 } },
  { id: 49, name: "Crispy Corn", category: "Veg Chinese", isVeg: true, prices: { Regular: 250 } },
  { id: 50, name: "Veg 65", category: "Veg Chinese", isVeg: true, prices: { Regular: 250 } },

  // Momos & Finger
  { id: 51, name: "French Fries", category: "Momos & Finger", isVeg: true, prices: { Regular: 150 } },
  { id: 52, name: "Veg Diet", category: "Momos & Finger", isVeg: true, prices: { Regular: 250 } },
  { id: 53, name: "Corn Chaat", category: "Momos & Finger", isVeg: true, prices: { Regular: 200 } },
  { id: 54, name: "Peanut Masala", category: "Momos & Finger", isVeg: true, prices: { Regular: 180 } },
  { id: 55, name: "Veg Steam Momos (8 Pcs)", category: "Momos & Finger", isVeg: true, prices: { Regular: 120 } },
  { id: 56, name: "Veg Fried Momos (8 Pcs)", category: "Momos & Finger", isVeg: true, prices: { Regular: 140 } },
  { id: 57, name: "Paneer Steam Momos (8 Pcs)", category: "Momos & Finger", isVeg: true, prices: { Regular: 140 } },
  { id: 58, name: "Paneer Fried Momos (8 Pcs)", category: "Momos & Finger", isVeg: true, prices: { Regular: 160 } },
  { id: 59, name: "Chicken Steam Momos (8 Pcs)", category: "Momos & Finger", isVeg: false, prices: { Regular: 150 } },
  { id: 60, name: "Chicken Fried Momos (8 Pcs)", category: "Momos & Finger", isVeg: false, prices: { Regular: 170 } },
  { id: 61, name: "Kurkure Momos", category: "Momos & Finger", isVeg: true, prices: { Regular: 200 } },

  // Biryani / Rice
  { id: 62, name: "Veg Biryani", category: "Biryani / Rice", isVeg: true, prices: { Regular: 210 } },
  { id: 63, name: "Egg Biryani", category: "Biryani / Rice", isVeg: false, prices: { Regular: 250 } },
  { id: 64, name: "Chicken Biryani", category: "Biryani / Rice", isVeg: false, prices: { Regular: 280 } },
  { id: 65, name: "Chicken Hyderabadi Biryani", category: "Biryani / Rice", isVeg: false, prices: { Regular: 300 } },
  { id: 66, name: "Mutton Biryani", category: "Biryani / Rice", isVeg: false, prices: { Regular: 390 } },
  { id: 67, name: "Steam Rice", category: "Biryani / Rice", isVeg: true, prices: { Regular: 100 } },
  { id: 68, name: "Jeera Rice", category: "Biryani / Rice", isVeg: true, prices: { Regular: 120 } },
  { id: 69, name: "Veg Pulao", category: "Biryani / Rice", isVeg: true, prices: { Regular: 150 } },

  // Non Veg Main Course
  { id: 70, name: "Butter Chicken (37 Spl.)", category: "Non Veg Main Course", isVeg: false, prices: { Qtr: 270, Half: 370, Full: 590 } },
  { id: 71, name: "Butter Chicken Boneless", category: "Non Veg Main Course", isVeg: false, prices: { Half: 390, Full: 600 } },
  { id: 72, name: "Kadhai Chicken (37 Spl.)", category: "Non Veg Main Course", isVeg: false, prices: { Qtr: 280, Half: 370, Full: 570 } },
  { id: 73, name: "Chicken Rara (37 Spl.)", category: "Non Veg Main Course", isVeg: false, prices: { Qtr: 290, Half: 430, Full: 630 } },
  { id: 74, name: "Chicken Lababdar", category: "Non Veg Main Course", isVeg: false, prices: { Qtr: 270, Half: 360, Full: 590 } },
  { id: 75, name: "Chicken Changezi", category: "Non Veg Main Course", isVeg: false, prices: { Half: 370, Full: 600 } },
  { id: 76, name: "Chicken Handi", category: "Non Veg Main Course", isVeg: false, prices: { Qtr: 270, Half: 380, Full: 590 } },
  { id: 77, name: "Chicken Curry", category: "Non Veg Main Course", isVeg: false, prices: { Qtr: 270, Half: 360, Full: 580 } },
  { id: 78, name: "Chicken Kali Mirch", category: "Non Veg Main Course", isVeg: false, prices: { Half: 380, Full: 610 } },
  { id: 79, name: "Chicken Masala", category: "Non Veg Main Course", isVeg: false, prices: { Half: 370, Full: 580 } },
  { id: 80, name: "Tawa Chicken", category: "Non Veg Main Course", isVeg: false, prices: { Qtr: 280, Half: 370, Full: 590 } },
  { id: 81, name: "Chicken Tikka Masala", category: "Non Veg Main Course", isVeg: false, prices: { Half: 450 } },
  { id: 82, name: "Egg Curry (2 Pcs)", category: "Non Veg Main Course", isVeg: false, prices: { Regular: 180 } },
  { id: 83, name: "Egg Bhurji (4 Pcs)", category: "Non Veg Main Course", isVeg: false, prices: { Regular: 180 } },
  { id: 84, name: "Egg Omelette (4 Pcs)", category: "Non Veg Main Course", isVeg: false, prices: { Regular: 180 } },
  // Non Veg Tandoori Starters
  { id: 85, name: "Tandoori Chicken", category: "Non Veg Tandoori Starters", isVeg: false, prices: { Half: 260, Full: 500 } },
  { id: 86, name: "Afghani Chicken", category: "Non Veg Tandoori Starters", isVeg: false, prices: { Half: 270, Full: 510 } },
  { id: 87, name: "Chicken Tikka", category: "Non Veg Tandoori Starters", isVeg: false, prices: { Full: 360 } },
  { id: 88, name: "Chicken Kali Mirch Tikka", category: "Non Veg Tandoori Starters", isVeg: false, prices: { Full: 390 } },
  { id: 89, name: "Chicken Malai Tikka", category: "Non Veg Tandoori Starters", isVeg: false, prices: { Full: 380 } },
  { id: 90, name: "Chicken Hariyali Tikka", category: "Non Veg Tandoori Starters", isVeg: false, prices: { Full: 390 } },
  { id: 91, name: "Chicken Lasooni Tikka", category: "Non Veg Tandoori Starters", isVeg: false, prices: { Full: 360 } },
  { id: 92, name: "Non Veg Platters", category: "Non Veg Tandoori Starters", isVeg: false, prices: { Full: 550 } },
  { id: 93, name: "Chicken Seekh Kebab", category: "Non Veg Tandoori Starters", isVeg: false, prices: { Full: 350 } },

  // Mutton Non Veg
  { id: 94, name: "Mutton Rogan Josh", category: "Mutton Non Veg", isVeg: false, prices: { Half: 380, Full: 650 } },
  { id: 95, name: "Mutton Do Pyaza", category: "Mutton Non Veg", isVeg: false, prices: { Half: 380, Full: 620 } },
  { id: 96, name: "Mutton Masala", category: "Mutton Non Veg", isVeg: false, prices: { Half: 400, Full: 600 } },

  // Fish
  { id: 97, name: "Fish Fry (8 Pcs)", category: "Fish", isVeg: false, prices: { Regular: 390 } },
  { id: 98, name: "Fish Tikka (8 Pcs)", category: "Fish", isVeg: false, prices: { Regular: 390 } },
  { id: 99, name: "Fish Curry (4 Pcs)", category: "Fish", isVeg: false, prices: { Regular: 390 } },

  // Non Veg Chinese
  { id: 100, name: "Chicken 65", category: "Non Veg Chinese", isVeg: false, prices: { Regular: 360 } },
  { id: 101, name: "Chilli Chicken (Dry)", category: "Non Veg Chinese", isVeg: false, prices: { Regular: 350 } },
  { id: 102, name: "Chilli Chicken (Gravy)", category: "Non Veg Chinese", isVeg: false, prices: { Regular: 390 } },
  { id: 103, name: "Chicken Crispy KFC", category: "Non Veg Chinese", isVeg: false, prices: { Regular: 390 } },
  { id: 104, name: "Chicken Salt & Pepper", category: "Non Veg Chinese", isVeg: false, prices: { Regular: 350 } },
  { id: 105, name: "Garlic Chicken", category: "Non Veg Chinese", isVeg: false, prices: { Regular: 360 } },
  { id: 106, name: "Chicken Lollipop (6 Pcs)", category: "Non Veg Chinese", isVeg: false, prices: { Regular: 380 } },

  // Salad & Raita
  { id: 107, name: "Green Salad", category: "Salad & Raita", isVeg: true, prices: { Regular: 100 } },
  { id: 108, name: "Boondi Raita", category: "Salad & Raita", isVeg: true, prices: { Regular: 100 } },
  { id: 109, name: "Mix Veg Raita", category: "Salad & Raita", isVeg: true, prices: { Regular: 120 } },
  { id: 110, name: "Plain Dahi", category: "Salad & Raita", isVeg: true, prices: { Regular: 80 } },
  { id: 111, name: "Lassi", category: "Salad & Raita", isVeg: true, prices: { Regular: 70 } },

  // Roll
  { id: 112, name: "Chowmein Roll", category: "Roll", isVeg: true, prices: { Regular: 80 } },
  { id: 113, name: "Paneer Roll", category: "Roll", isVeg: true, prices: { Regular: 100 } },
  { id: 114, name: "Double Egg Roll", category: "Roll", isVeg: false, prices: { Regular: 120 } },
  { id: 115, name: "Chicken Roll", category: "Roll", isVeg: false, prices: { Regular: 130 } },
  { id: 116, name: "Chaap Roll", category: "Roll", isVeg: true, prices: { Regular: 130 } },

  // Bread / Roti
  { id: 117, name: "Tandoori Roti", category: "Bread / Roti", isVeg: true, prices: { Regular: 15 } },
  { id: 118, name: "Tandoori Butter Roti", category: "Bread / Roti", isVeg: true, prices: { Regular: 18 } },
  { id: 119, name: "Missi Roti", category: "Bread / Roti", isVeg: true, prices: { Regular: 30 } },
  { id: 120, name: "Masala Roti", category: "Bread / Roti", isVeg: true, prices: { Regular: 25 } },
  { id: 121, name: "Butter Naan", category: "Bread / Roti", isVeg: true, prices: { Regular: 50 } },
  { id: 122, name: "Stuffed Naan", category: "Bread / Roti", isVeg: true, prices: { Regular: 60 } },
  { id: 123, name: "Garlic Naan", category: "Bread / Roti", isVeg: true, prices: { Regular: 55 } },
  { id: 124, name: "Paneer Naan", category: "Bread / Roti", isVeg: true, prices: { Regular: 60 } },
  { id: 125, name: "Lachha Paratha", category: "Bread / Roti", isVeg: true, prices: { Regular: 35 } },
  { id: 126, name: "Keema Naan", category: "Bread / Roti", isVeg: false, prices: { Regular: 100 } },
  { id: 127, name: "Aloo Onion Paratha", category: "Bread / Roti", isVeg: true, prices: { Regular: 60 } },
  { id: 128, name: "Gobhi Paratha", category: "Bread / Roti", isVeg: true, prices: { Regular: 60 } },
  { id: 129, name: "Paneer Paratha", category: "Bread / Roti", isVeg: true, prices: { Regular: 70 } },
  { id: 130, name: "Paneer Kulcha", category: "Bread / Roti", isVeg: true, prices: { Regular: 60 } },
  { id: 131, name: "Mirch Paratha", category: "Bread / Roti", isVeg: true, prices: { Regular: 50 } },
  { id: 132, name: "Aloo Naan", category: "Bread / Roti", isVeg: true, prices: { Regular: 50 } },

  // Fried Rice
  { id: 133, name: "Veg Fried Rice", category: "Fried Rice", isVeg: true, prices: { Regular: 200 } },
  { id: 134, name: "Chicken Fried Rice", category: "Fried Rice", isVeg: false, prices: { Regular: 230 } },
  { id: 135, name: "Egg Fried Rice", category: "Fried Rice", isVeg: false, prices: { Regular: 220 } },
  { id: 136, name: "Veg Singapuri Fried Rice", category: "Fried Rice", isVeg: true, prices: { Regular: 200 } },

  // Desserts
  { id: 137, name: "Ice Cream", category: "Desserts", isVeg: true, prices: { Regular: 60 } },
  { id: 138, name: "Gulab Jamun (2 Pcs)", category: "Desserts", isVeg: true, prices: { Regular: 60 } },

  // Noodles & Soups
  { id: 139, name: "Hakka Noodles", category: "Noodles & Soups", isVeg: true, prices: { Half: 120, Full: 160 } },
  { id: 140, name: "Singapuri Noodles", category: "Noodles & Soups", isVeg: true, prices: { Half: 120, Full: 160 } },
  { id: 141, name: "Garlic Noodles", category: "Noodles & Soups", isVeg: true, prices: { Half: 130, Full: 160 } },
  { id: 142, name: "Egg Noodles", category: "Noodles & Soups", isVeg: false, prices: { Full: 150 } },
  { id: 143, name: "Tomato Soup", category: "Noodles & Soups", isVeg: true, prices: { Full: 150 } },
  { id: 144, name: "Manchow Soup", category: "Noodles & Soups", isVeg: true, prices: { Half: 150, Full: 180 } },
  { id: 145, name: "Hot & Sour Soup", category: "Noodles & Soups", isVeg: true, prices: { Half: 150, Full: 180 } },
  { id: 146, name: "Chicken Coriander Soup", category: "Noodles & Soups", isVeg: false, prices: { Full: 180 } },

  // Veg Burgers/Sandwich
  { id: 147, name: "Aloo Tikki Burger", category: "Veg Burgers/Sandwich", isVeg: true, prices: { Regular: 80 } },
  { id: 148, name: "Supreme Burger", category: "Veg Burgers/Sandwich", isVeg: true, prices: { Regular: 100 } },
  { id: 149, name: "Veg Sandwich", category: "Veg Burgers/Sandwich", isVeg: true, prices: { Regular: 90 } },
  { id: 150, name: "Veg Cheese Sandwich", category: "Veg Burgers/Sandwich", isVeg: true, prices: { Regular: 100 } },
  { id: 151, name: "Veg Raseela Sandwich", category: "Veg Burgers/Sandwich", isVeg: true, prices: { Regular: 120 } },

  // Shakes & Beverages
  { id: 152, name: "Cold Coffee", category: "Shakes & Beverages", isVeg: true, prices: { Regular: 100 } },
  { id: 153, name: "Chocolate Shake", category: "Shakes & Beverages", isVeg: true, prices: { Regular: 160 } },
  { id: 154, name: "Strawberry Shake", category: "Shakes & Beverages", isVeg: true, prices: { Regular: 160 } },
  { id: 155, name: "Cold Drinks", category: "Shakes & Beverages", isVeg: true, prices: { Regular: "MRP" } },
  { id: 156, name: "Mineral Water", category: "Shakes & Beverages", isVeg: true, prices: { Regular: "MRP" } },
  { id: 157, name: "Mint Mojito", category: "Shakes & Beverages", isVeg: true, prices: { Regular: 100 } },
  { id: 158, name: "Lemon Soda", category: "Shakes & Beverages", isVeg: true, prices: { Regular: 60 } },
  { id: 159, name: "Coffee", category: "Shakes & Beverages", isVeg: true, prices: { Regular: 50 } },
  { id: 160, name: "Tea", category: "Shakes & Beverages", isVeg: true, prices: { Regular: 30 } },
  { id: 161, name: "Kulhad Tea", category: "Shakes & Beverages", isVeg: true, prices: { Regular: 25 } }
];

let cart = [];
let selectedCategory = "All";
let selectedPortions = {};

function initCategories() {
  const categories = ["All", ...new Set(menuItems.map(item => item.category))];
  const filterBar = document.getElementById("filter-bar");
  filterBar.innerHTML = "";

  categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = cat === "All" ? "filter-btn active" : "filter-btn";
    btn.innerText = cat;
    btn.onclick = () => {
      selectedCategory = cat;
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      applyFilters();
    };
    filterBar.appendChild(btn);
  });
}

function applyFilters() {
  const searchText = document.getElementById("search-input").value.toLowerCase().trim();
  const vegOnly = document.getElementById("veg-only-checkbox").checked;

  const filtered = menuItems.filter(item => {
    const matchesCat = selectedCategory === "All" || item.category === selectedCategory;
    const matchesVeg = !vegOnly || item.isVeg;
    const matchesSearch = item.name.toLowerCase().includes(searchText) || item.category.toLowerCase().includes(searchText);
    return matchesCat && matchesVeg && matchesSearch;
  });

  renderMenu(filtered);
}

function selectPortion(itemId, portion) {
  selectedPortions[itemId] = portion;
  applyFilters();
}

function renderMenu(items) {
  const grid = document.getElementById("menu-grid");
  grid.innerHTML = "";

  if (items.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#6b7280;">No matching dishes found. Try clearing your search or filters.</p>`;
    return;
  }

  items.forEach(item => {
    const iconClass = item.isVeg ? "veg-icon" : "nonveg-icon";
    const portionKeys = Object.keys(item.prices);
    const activePortion = selectedPortions[item.id] || portionKeys[0];
    const currentPrice = item.prices[activePortion];
    const priceDisplay = typeof currentPrice === "number" ? `₹${currentPrice}` : currentPrice;
    const isBestseller = item.name.includes("37 Spl.");
    const badgeHTML = isBestseller ? `<span class="bestseller-badge">⭐ Bestseller</span>` : "";

    let portionHTML = "";
    if (portionKeys.length > 1) {
      portionHTML = `<div class="portion-group">` + portionKeys.map(p => `
        <button class="portion-btn ${p === activePortion ? 'selected' : ''}" onclick="selectPortion(${item.id}, '${p}')">
          ${p} (₹${item.prices[p]})
        </button>
      `).join("") + `</div>`;
    } else if (portionKeys[0] !== "Regular") {
      portionHTML = `<div class="category-tag">Portion: ${portionKeys[0]}</div>`;
    }

    const card = document.createElement("div");
    card.className = "menu-card";
    card.innerHTML = `
      <div>
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <span class="${iconClass}"></span>
          <span class="category-tag">${item.category}</span>
        </div>
        <h3>${item.name}${badgeHTML}</h3>
        ${portionHTML}
      </div>
      <div class="card-bottom">
        <span class="price">${priceDisplay}</span>
        <button class="add-btn" onclick="addToCart(${item.id}, '${activePortion}')">+ Add</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function addToCart(id, portion) {
  const item = menuItems.find(p => p.id === id);
  const price = item.prices[portion];
  const cartKey = `${id}-${portion}`;
  const displayName = portion === "Regular" ? item.name : `${item.name} (${portion})`;

  const existing = cart.find(entry => entry.cartKey === cartKey);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ cartKey, name: displayName, price, qty: 1 });
  }
  updateCartUI();
}

function changeQty(cartKey, delta) {
  const index = cart.findIndex(entry => entry.cartKey === cartKey);
  if (index > -1) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
  }
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").innerText = totalCount;

  const stickyBar = document.getElementById("sticky-cart-bar");
  const cartContainer = document.getElementById("cart-items");
  const subtotalEl = document.getElementById("cart-subtotal-price");
  const deliveryEl = document.getElementById("cart-delivery-fee");
  const hintEl = document.getElementById("free-delivery-msg");
  const totalPriceEl = document.getElementById("cart-total-price");

  if (cart.length === 0) {
    stickyBar.classList.add("hidden");
    cartContainer.innerHTML = `<p class="empty-msg">Your cart is empty. Add delicious food from the menu!</p>`;
    subtotalEl.innerText = "0";
    deliveryEl.innerText = `₹${DELIVERY_CHARGE}`;
    hintEl.innerText = `Free delivery on orders ₹${FREE_DELIVERY_MIN}+`;
    totalPriceEl.innerText = "0";
    return;
  }

  let subtotal = 0;
  let hasMRP = false;
  cartContainer.innerHTML = "";

  cart.forEach(item => {
    const isNumeric = typeof item.price === "number";
    const subText = isNumeric ? `₹${item.price} x ${item.qty}` : `MRP x ${item.qty}`;
    if (isNumeric) {
      subtotal += item.price * item.qty;
    } else {
      hasMRP = true;
    }

    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `
      <div>
        <strong>${item.name}</strong><br>
        <small>${subText}</small>
      </div>
      <div class="qty-controls">
        <button onclick="changeQty('${item.cartKey}', -1)">-</button>
        <span>${item.qty}</span>
        <button onclick="changeQty('${item.cartKey}', 1)">+</button>
      </div>
    `;
    cartContainer.appendChild(row);
  });

  // Update Sticky Bottom Bar
  stickyBar.classList.remove("hidden");
  document.getElementById("sticky-count").innerText = totalCount;
  document.getElementById("sticky-subtotal").innerText = hasMRP ? `${subtotal} + MRP` : subtotal;

  // Calculate Delivery Fee
  const isFreeDelivery = subtotal >= FREE_DELIVERY_MIN;
  const deliveryFee = isFreeDelivery ? 0 : DELIVERY_CHARGE;
  const grandTotal = subtotal + deliveryFee;

  subtotalEl.innerText = hasMRP ? `${subtotal} + MRP` : subtotal;
  deliveryEl.innerText = isFreeDelivery ? "FREE" : `₹${deliveryFee}`;
  hintEl.innerText = isFreeDelivery
    ? "🎉 You unlocked FREE delivery!"
    : `Add ₹${FREE_DELIVERY_MIN - subtotal} more for FREE delivery!`;
  totalPriceEl.innerText = hasMRP ? `${grandTotal} + MRP items` : grandTotal;
}

function toggleCart() {
  document.getElementById("cart-modal").classList.toggle("hidden");
}

function sendWhatsAppOrder() {
  if (cart.length === 0) {
    alert("Please add at least one item to your cart first!");
    return;
  }

  const name = document.getElementById("cust-name").value.trim();
  const address = document.getElementById("cust-address").value.trim();
  const notes = document.getElementById("cust-notes").value.trim();

  if (!name || !address) {
    alert("Please enter your Name and Delivery Address.");
    return;
  }

  let message = `*New Order - 37 Food Hub*\n\n`;
  let subtotal = 0;
  let hasMRP = false;

  cart.forEach((item, index) => {
    if (typeof item.price === "number") {
      const sub = item.price * item.qty;
      subtotal += sub;
      message += `${index + 1}. ${item.name} x ${item.qty} = ₹${sub}\n`;
    } else {
      hasMRP = true;
      message += `${index + 1}. ${item.name} x ${item.qty} = MRP\n`;
    }
  });

  const isFreeDelivery = subtotal >= FREE_DELIVERY_MIN;
  const deliveryFee = isFreeDelivery ? 0 : DELIVERY_CHARGE;
  const grandTotal = subtotal + deliveryFee;

  message += `\nSubtotal: ₹${subtotal}${hasMRP ? " + MRP" : ""}`;
  message += `\nDelivery Fee: ${isFreeDelivery ? "FREE" : "₹" + deliveryFee}`;
  message += `\n*Grand Total: ₹${grandTotal}${hasMRP ? " + MRP items" : ""}*\n`;
  message += `\n*Customer Details:*\nName: ${name}\nAddress: ${address}`;
  if (notes) {
    message += `\nNotes: ${notes}`;
  }

  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/9927717489?text=${encodedMessage}`;
  window.open(whatsappURL, "_blank");
}

initCategories();
applyFilters();


// ===== Mobile navigation menu =====
function setNavOpen(open) {
  const links = document.getElementById("nav-links");
  const toggle = document.querySelector(".menu-toggle");
  if (!links || !toggle) return;
  links.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
}

function toggleNav() {
  const links = document.getElementById("nav-links");
  setNavOpen(!links.classList.contains("open"));
}

// Close the menu after choosing a link, pressing Escape, tapping outside, or widening the screen
document.querySelectorAll("#nav-links a").forEach(link => {
  link.addEventListener("click", () => setNavOpen(false));
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") setNavOpen(false);
});

document.addEventListener("click", e => {
  if (!e.target.closest(".navbar")) setNavOpen(false);
});

window.matchMedia("(min-width: 769px)").addEventListener("change", e => {
  if (e.matches) setNavOpen(false);
});
