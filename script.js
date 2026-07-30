const foods = [
  { name: "טונה עם מיונז", image: "images/tuna.png" },
  { name: "קורנפלקס", image: "images/cornflakes.png" },
  { name: "אקטימל", image: "images/actimel.png" },
  { name: "חביטה", image: "images/omelet.png" },
  { name: "ביצה קשה", image: "images/egg.png" },
  { name: "לחם", image: "images/bread.png" },
  { name: "גבינה לבנה", image: "images/white-cheese.png" },
  { name: "גבינה צהובה", image: "images/yellow-cheese.png" },
  { name: "קוטג'", image: "images/cottage.png" },
  { name: "טוסט עם גבינה צהובה", image: "images/toast.png" },
  { name: "שוקו", image: "images/choco.png" },
  { name: "חמאת בוטנים", image: "images/peanut-butter.png" }
];

const foodsContainer = document.getElementById("foods");

foods.forEach((food, index) => {

  const card = document.createElement("div");
  card.className = "food-card";
  card.draggable = true;
  card.id = "food-" + index;

  card.innerHTML = `
      <img src="${food.image}" alt="${food.name}">
      <span>${food.name}</span>
  `;

  foodsContainer.appendChild(card);

});

let dragged = null;

document.querySelectorAll(".food-card").forEach(card => {

  card.addEventListener("dragstart", () => {

    dragged = card;

    setTimeout(() => {
      card.style.opacity = ".4";
    },0);

  });

  card.addEventListener("dragend", () => {

    card.style.opacity = "1";

  });

});

document.querySelectorAll(".dropzone").forEach(box => {

  box.addEventListener("dragover", e => {
    e.preventDefault();
    box.classList.add("hover");
  });

  box.addEventListener("dragleave", () => {
    box.classList.remove("hover");
  });

  box.addEventListener("drop", e => {

    e.preventDefault();

    box.classList.remove("hover");

    if (dragged) {
      box.appendChild(dragged);
    }

  });

});

document.getElementById("done").addEventListener("click", () => {

  alert("כל הכבוד אלכס! 🎉");

});
