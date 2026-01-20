// WRITE YOUR JS CODE HERE


const sidebarLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");

function hideAllSections() {
  sections.forEach((section) => {
    section.style.display = "none";
  });
}

function removeActive() {
  sidebarLinks.forEach((link) => {
    link.classList.remove("bg-blue-500/10", "text-blue-400");
    link.classList.add("text-slate-300");
  });
}

function showSection(sectionId) {
  hideAllSections();
  const section = document.getElementById(sectionId);
  if (section) section.style.display = "block";
}

sidebarLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault(); 
    const sectionId = link.dataset.section;

    showSection(sectionId);
    removeActive();

    link.classList.add("bg-blue-500/10", "text-blue-400");
    link.classList.remove("text-slate-300");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const firstSection = sidebarLinks[0].dataset.section;
  showSection(firstSection);
  sidebarLinks[0].classList.add("bg-blue-500/10", "text-blue-400");
  sidebarLinks[0].classList.remove("text-slate-300");
});


const NASA_API_KEY = "utKjoeSjje4gD2fmm8kgO9iK9eTxbhAJsaVUiJ4r";
const apodImage = document.getElementById("apod-image");
const apodTitle = document.getElementById("apod-title");
const apodExplanation = document.getElementById("apod-explanation");
const apodDateText = document.getElementById("apod-date");
const apodDateDetail = document.getElementById("apod-date-detail");
const apodDateInfo = document.getElementById("apod-date-info");
const apodMediaType = document.getElementById("apod-media-type");
const apodCopyright = document.getElementById("apod-copyright");

const dateInput = document.getElementById("apod-date-input");
const loadDateBtn = document.getElementById("load-date-btn");
const todayBtn = document.getElementById("today-apod-btn");
const loading = document.getElementById("apod-loading");

const dateLabel = document.querySelector(".date-input-wrapper span");

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const today = new Date().toISOString().split("T")[0];
dateInput.max = today;

function fetchAPOD(date = "") {
  loading.classList.remove("hidden");

  let url = `https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}`;
  if (date) {
    url += `&date=${date}`;
  }

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      displayAPOD(data);
    })
    .catch((error) => {
      console.error("NASA APOD Error:", error);
    })
    .finally(() => {
      loading.classList.add("hidden");
    });
}
function displayAPOD(data) {
  apodTitle.textContent = data.title;
  apodExplanation.textContent = data.explanation;

  apodDateText.textContent = `Astronomy Picture of the Day - ${data.date}`;
  apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;
  apodDateInfo.textContent = data.date;

  apodMediaType.textContent =
    data.media_type === "image" ? "Image" : "Video";

  if (data.media_type === "image") {
    apodImage.src = data.url;
  } else {

    apodImage.src = "./assets/images/placeholder.webp";
  }

  if (data.copyright) {
    apodCopyright.textContent = `© ${data.copyright}`;
  } else {
    apodCopyright.textContent = "© NASA";
  }
}

dateInput.addEventListener("change", () => {
  if (dateInput.value) {
    dateLabel.textContent = formatDate(dateInput.value);
  }
});

loadDateBtn.addEventListener("click", () => {
  if (!dateInput.value) {
    alert("Please select a date first");
    return;
  }
  fetchAPOD(dateInput.value);
});

todayBtn.addEventListener("click", () => {
  dateInput.value = today;
  dateLabel.textContent = formatDate(today);
  fetchAPOD();
});
dateInput.value = today;
dateLabel.textContent = formatDate(today);
fetchAPOD();
///////////////////////



const FEATURED_CONTAINER = document.getElementById("featured-launch");
const LAUNCHES_GRID = document.getElementById("launches-grid");
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatTime(dateString) {
  const date = new Date(dateString);
  return date.toUTCString().split(" ")[4] + " UTC";
}

function daysUntilLaunch(dateString) {
  const launchDate = new Date(dateString);
  const today = new Date();
  const diff = launchDate - today;
  return Math.max(Math.ceil(diff / (1000 * 60 * 60 * 24)), 0);
}

function fetchLaunches() {
  const url =
    "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10";

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const launches = data.results;

      if (!launches || launches.length === 0) return;

      
      renderFeaturedLaunch(launches[0]);

      LAUNCHES_GRID.innerHTML = "";
      launches.slice(1).forEach((launch) => {
        LAUNCHES_GRID.appendChild(createLaunchCard(launch));
      });
    })
    .catch((err) => {
      console.error("Launches API Error:", err);
    });
}
function renderFeaturedLaunch(launch) {
  FEATURED_CONTAINER.innerHTML = `
    <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden">
      <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
        <div>
          <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold">
            Featured Launch
          </span>

          <h3 class="text-3xl font-bold mt-4 mb-3">${launch.name}</h3>

          <p class="text-slate-400 mb-4">
            ${launch.launch_service_provider?.name || "Unknown Provider"}
          </p>

          <div class="inline-flex items-center gap-3 px-6 py-3 bg-blue-500/20 rounded-xl mb-6">
            <div>
              <p class="text-2xl font-bold text-blue-400">
                ${daysUntilLaunch(launch.net)}
              </p>
              <p class="text-xs text-slate-400">Days Until Launch</p>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4 mb-6 text-sm">
            <div>
              <p class="text-slate-400">Date</p>
              <p class="font-semibold">${formatDate(launch.net)}</p>
            </div>
            <div>
              <p class="text-slate-400">Time</p>
              <p class="font-semibold">${formatTime(launch.net)}</p>
            </div>
            <div>
              <p class="text-slate-400">Rocket</p>
              <p class="font-semibold">
                ${launch.rocket?.configuration?.name || "N/A"}
              </p>
            </div>
            <div>
              <p class="text-slate-400">Location</p>
              <p class="font-semibold text-sm">
                ${launch.pad?.name || "Unknown"}
              </p>
            </div>
          </div>

          <p class="text-slate-300 mb-6">
            ${launch.mission?.description || "No description available."}
          </p>

          <!-- Buttons Section -->
          <div class="flex items-center gap-4">
            <button class="flex items-center gap-2 px-5 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors">
              <i class="fas fa-info-circle"></i>
              View Full Details
            </button>

            <div class="flex gap-2">
              <button class="flex items-center justify-center w-10 h-10 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
<i class="fa-regular fa-heart"></i>
              </button>
              <button class="flex items-center justify-center w-10 h-10 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                <i class="fa-regular fa-bell"></i>
              </button>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-center bg-slate-800 rounded-2xl">
         <img src="assets/images/launch-placeholder.png" alt="Rocket" class="w-full h-full object-cover rounded-2xl" />

        </div>
      </div>
    </div>
  `;
}
function createLaunchCard(launch) {
  const card = document.createElement("div");
  card.className =
    "bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all";

  card.innerHTML = `
    <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
     <img src="assets/images/launch-placeholder.png" alt="Rocket" class="w-full h-full object-cover" />

    </div>

    <div class="p-5">
      <h4 class="font-bold text-lg mb-2">${launch.name}</h4>

      <p class="text-sm text-slate-400 mb-3">
        ${launch.launch_service_provider?.name || "Unknown"}
      </p>

      <div class="space-y-2 text-sm mb-4">
        <div>📅 ${formatDate(launch.net)}</div>
        <div>⏰ ${formatTime(launch.net)}</div>
        <div>🚀 ${
          launch.rocket?.configuration?.name || "N/A"
        }</div>
        <div>📍 ${launch.pad?.name || "Unknown"}</div>
      </div>
<div class="flex gap-2">
      <button class="w-full px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
        Details
      </button>
      <div class="flex gap-2">
              <button class="flex items-center justify-center w-10 h-10 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
<i class="fa-regular fa-heart"></i>
              </button>
    </div>
  `;

  return card;
}

fetchLaunches();

///////////////////////////////////////

const PLANETS_API = "https://solar-system-opendata-proxy.vercel.app/api/planets";

const planetsGrid = document.getElementById("planets-grid");
const detailImage = document.getElementById("planet-detail-image");
const detailName = document.getElementById("planet-detail-name");
const detailDescription = document.getElementById("planet-detail-description");
const planetDistance = document.getElementById("planet-distance");
const planetRadius = document.getElementById("planet-radius");
const planetMass = document.getElementById("planet-mass");
const planetMoons = document.getElementById("planet-moons");
const planetType = document.getElementById("planet-body-type");

const planetNames = [
  "mercury", "venus", "earth", "mars", 
  "jupiter", "saturn", "uranus", "neptune"
];

const planetImages = {
  mercury: "./assets/images/mercury.png",
  venus: "./assets/images/venus.png",
  earth: "./assets/images/earth.png",
  mars: "./assets/images/mars.png",
  jupiter: "./assets/images/jupiter.png",
  saturn: "./assets/images/saturn.png",
  uranus: "./assets/images/uranus.png",
  neptune: "./assets/images/neptune.png",
};

const planetTypes = {
  mercury: "Terrestrial",
  venus: "Terrestrial",
  earth: "Terrestrial",
  mars: "Terrestrial",
  jupiter: "Gas Giant",
  saturn: "Gas Giant",
  uranus: "Ice Giant",
  neptune: "Ice Giant",
};

async function fetchPlanetData(name) {
  try {
    const res = await fetch(`${PLANETS_API}${name}`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching planet:", name, error);
    return null;
  }
}


async function loadPlanets() {
  planetsGrid.innerHTML = ""; // فاضي قبل الإضافة
  for (const name of planetNames) {
    const data = await fetchPlanetData(name);
    if (!data) continue;

    const card = document.createElement("div");
    card.className =
      "planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group";
    card.innerHTML = `
      <div class="relative mb-3 h-24 flex items-center justify-center">
        <img src="${planetImages[name]}" alt="${name}" class="w-20 h-20 object-contain group-hover:scale-110 transition-transform" />
      </div>
      <h4 class="font-semibold text-center text-sm">${data.englishName}</h4>
      <p class="text-xs text-slate-400 text-center">${(data.semimajorAxis / 1e6).toFixed(2)} AU</p>
    `;

    card.addEventListener("click", () => showPlanetDetails(data, name));
    planetsGrid.appendChild(card);
  }
}



function showPlanetDetails(data, name) {
  detailImage.src = planetImages[name] || "";
  detailName.textContent = data.englishName;
  detailDescription.textContent = data.discoveryDate
    ? `Discovered on ${data.discoveryDate} by ${data.discoveredBy || "Unknown"}`
    : "Known since antiquity";

  planetDistance.textContent = (data.semimajorAxis / 1e6).toFixed(2) + "M km";
  planetRadius.textContent = data.meanRadius ? `${data.meanRadius} km` : "N/A";
  planetMass.textContent = data.mass ? `${data.mass.massValue} ×10^${data.mass.massExponent} kg` : "N/A";
  planetMoons.textContent = data.moons ? data.moons.length : 0;
  planetType.textContent = planetTypes[name] || "N/A";
}

document.addEventListener("DOMContentLoaded", loadPlanets);
