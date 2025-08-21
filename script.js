document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("cards-container");
  const menuItems = document.querySelectorAll(".menu p");
  let data = [];
  let currentPeriod = "weekly";
  
  const backgrounds = {
    "Work": "images/icon-work.svg",
    "Play": "images/icon-play.svg",
    "Study": "images/icon-study.svg",
    "Exercise": "images/icon-exercise.svg",
    "Social": "images/icon-social.svg",
    "Self Care": "images/icon-self-care.svg"
  };


  const colors = {
    "Work": "#ff8b64",
    "Play": "#56c2e6",
    "Study": "#ff5e7d",
    "Exercise": "#4acf81",
    "Social": "#7536d3",
    "Self Care": "#f1c75b"
  };


  fetch("data.json")
    .then(res => res.json())
    .then(json => {
      data = json;
      renderCards();
    });


  function renderCards() {
    container.innerHTML = "";
    data.forEach(item => {
      const { title, timeframes } = item;
      const current = timeframes[currentPeriod].current;
      const previous = timeframes[currentPeriod].previous;

      const card = document.createElement("div");
      card.classList.add("card");
      card.style.backgroundColor = colors[title];
      card.style.backgroundImage = `url(${backgrounds[title]})`;
      card.style.backgroundRepeat = "no-repeat";
      card.style.backgroundPosition = "top right 20px";
      card.style.backgroundSize = "60px";

      card.innerHTML = `
        <div class="card-content">
          <div class="card-header">
            <h3>${title}</h3>
            <img src="images/icon-ellipsis.svg" alt="menu" class="ellipsis">
          </div>
          <p class="hours">${current}hrs</p>
          <p class="last-week">Last ${getLabel(currentPeriod)} - ${previous}hrs</p>
        </div>
      `;

      container.appendChild(card);
    });
  }


  function getLabel(period) {
    if (period === "daily") return "Day";
    if (period === "weekly") return "Week";
    if (period === "monthly") return "Month";
  }

  menuItems.forEach(item => {
    item.addEventListener("click", () => {
      menuItems.forEach(i => i.classList.remove("active"));
      item.classList.add("active");
      currentPeriod = item.dataset.period;
      renderCards();
    });
  });
});
