// Divisions, categories, and medicines
const divisions = [
  "Mankind", "Micro Labs", "Sun Pharma", "Sanofi", "Cipla", "Dr. Reddy's", "Zydus",
  "Torrent", "Abbott", "Glenmark", "Lupin", "Alkem", "Pfizer", "Novartis", "Aurobindo"
];

const categories = ["Tablet", "Syrup", "Drops", "Sachet"];

const medicines = {
  "Tablet": ["Paracetamol", "Azithromycin", "Cetrizine"],
  "Syrup": ["Cough Syrup", "Paracetamol Syrup", "Vitamin Syrup"],
  "Drops": ["Ear Drops", "Eye Drops", "Nasal Drops"],
  "Sachet": ["ORS Sachet", "Protein Sachet", "Vitamin Sachet"]
};

const divisionContainer = document.getElementById("division-container");
const categoryContainer = document.getElementById("category-container");
const medicineContainer = document.getElementById("medicine-container");

// Show divisions
divisions.forEach(div => {
  const divBox = document.createElement("div");
  divBox.classList.add("division");
  divBox.textContent = div;
  divBox.addEventListener("click", () => showCategories(div));
  divisionContainer.appendChild(divBox);
});

// Show categories
function showCategories(division) {
  categoryContainer.innerHTML = `<h3>${division} - Categories</h3>`;
  categories.forEach(cat => {
    const catBox = document.createElement("div");
    catBox.classList.add("category");
    catBox.textContent = cat;
    catBox.addEventListener("click", () => showMedicines(cat));
    categoryContainer.appendChild(catBox);
  });
  categoryContainer.classList.remove("hidden");
  medicineContainer.classList.add("hidden");
}

// Show medicines
function showMedicines(category) {
  medicineContainer.innerHTML = `<h3>${category} - Medicines</h3>`;
  medicines[category].forEach(med => {
    const medBox = document.createElement("div");
    medBox.classList.add("medicine");
    medBox.textContent = med;
    medicineContainer.appendChild(medBox);
  });
  medicineContainer.classList.remove("hidden");
}
