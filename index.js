/*** Dark Mode ***
  
  Purpose:
  - Use this starter code to add a dark mode feature to your website.

  When To Modify:
  - [ ] Project 5 (REQUIRED FEATURE) 
  - [ ] Any time after
***/

// Step 1: Select the theme button //
const themeButton = document.getElementById("theme-button") 

// Step 2: Write the callback function
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  // This section will run whenever the button is clicked
  
}

// Step 3: Register a 'click' event listener for the theme button,
//             and tell it to use toggleDarkMode as its callback function
themeButton.addEventListener("click", toggleDarkMode);



// Step 1: Add your query for the submit RSVP button here
const addParticipant = (event, person) => {

  // Step 2: Write your code to manipulate the DOM here

  const rsvpButton = document.getElementById("rsvp-button");
  console.log("Submit button clicked!");
  let count = 3;

  const nameInput = document.getElementById("Name");
  const name = nameInput.value;
  const emailInput = document.getElementById("Email");
  const email = emailInput.value;
  const cityInput = document.getElementById("City");


  const city = cityInput ? cityInput.value : "";

  const newP = document.createElement("p");
  newP.textContent = `🎟️ ${nameInput.value} from ${city} has RSVP'd.`;
  const rsvpList = document.querySelector(".rsvp-participants");
  const newCountP = document.createElement("p");

  newCountP.id = "rsvp-count";
  rsvpList.appendChild(newP);
  // Debug: log to console


  console.log("Name:", name);
  console.log("Email:", email);
  console.log("City:", city);

  

}

const rsvpButton = document.getElementById("rsvp-button");

rsvpButton.addEventListener("click", function(event) {
  event.preventDefault();
  validateForm();
});

const countP = document.getElementById("rsvp-count");


// Step 3: Add a click event listener to the submit RSVP button here


/*** Form Validation ***
  
  Purpose:
  - Prevents invalid form submissions from being added to the list of participants.

  When To Modify:
  - [ ] Project 7 (REQUIRED FEATURE)
  - [ ] Project 7 (STRETCH FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/

// Step 1: We actually don't need to select the form button again -- we already did it in the RSVP code above.

// Step 2: Write the callback function
const validateForm = () => {
  let containsErrors = false;

  var rsvpInputs = document.getElementById("rsvp-form").elements;
  for (let i = 0; i < rsvpInputs.length; i++) {
    const input = rsvpInputs[i];

    if (input.value.trim().length < 2) {
      containsErrors = true;
      input.classList.add("error");
    } else {
      input.classList.remove("error");
    }
  }

  const email = document.getElementById("Email");
  const emailPattern = /^[^@]+@[^@]+\.[a-z]{2,}$/i;

  if (!emailPattern.test(email.value.trim())) {
    containsErrors = true;
    email.classList.add("error");
  } else {
    email.classList.remove("error");
  }
  


  if (!containsErrors) {
    const person = {
      name: document.getElementById("Name").value.trim(),
      email: document.getElementById("Email").value.trim(),
      city: document.getElementById("City").value.trim()
    };
    console.log(person)
    console.log("Hello")
    toggleSuccessModal(person);
    

    // Add person to participant list or backend
    addParticipant(person);

    
  }  document.getElementById("rsvp-form").reset()


  





  // TODO: Loop through all inputs

  // TODO: Inside loop, validate the value of each input

  // TODO: If no errors, call addParticipant() and clear fields



}


// Step 3: Replace the form button's event listener with a new one that calls validateForm()



/*** Animations [PLACEHOLDER] [ADDED IN UNIT 8] ***/

/*** Modal ***
  
  Purpose:
  - Use this starter code to add a pop-up modal to your website.

  When To Modify:
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Project 9 (STRETCH FEATURE)
  - [ ] Any time after
***/

let waveInternal;
let modal = document.getElementById("thanks-modal");

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("success-modal");
  const closeModalBtn = document.getElementById("close-modal-btn");


  function closeModal() {
    modal.style.display = "none";
    clearInterval(waveInternal); // Stop animation if needed
  }

  closeModalBtn.addEventListener("click", closeModal);
});



const toggleSuccessModal = (person) => {
  const modal = document.getElementById("success-modal");
  const modalText = document.getElementById("modal-text");
  
   // TODO: Update modal display to flex
   modal.style.display = "flex";
    const nameInput = document.getElementById("Name")
    console.log("Hi")
    console.log(nameInput)
   animateImage();
   // TODO: Update modal text to personalized message
   modalText.textContent = `Thank you, ${nameInput.value} for RSVPing! 🎉!`;
   const name = nameInput.value

   let intervalId = setInterval(animateImage, 500);

   // Set modal timeout to 5 seconds
   setTimeout(() => {
   modal.style.display = "none";
   clearInterval(intervalId)
  }, 5000);
}

const animateImage = (person) => {
  const rotateFactor = 0;
  const modalImage = document.getElementById("modal-image");

  function animateImage(){
    if (rotateFactor === 0) {
      rotateFactor = -10;
    } else {
      rotateFactor = 0;
    }

    modalImage.style.transform = `rotate(${rotateFactor}deg)`;
    requestAnimationFrame(animateImage);
    setTimeout(animateImage, 200);
  }

}

function reduceMotion() {
  document.body.classList.toggle("reduce-motion");
}

// Add event listener to the button after DOM loads
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("reduce-motion-btn");
  let motionReduced = false;
  
  console.log("clicked")
  if (button) {
    button.addEventListener("click", reduceMotion);
  } else {
    console.error("Reduce Motion button not found!");
  }
});

// Dropdown toggle for Bus Schedule
const dropdownToggle = document.querySelector(".dropdown-toggle");
const dropdownMenu = document.querySelector(".dropdown-menu");

dropdownToggle.addEventListener("click", function(e) {
  e.preventDefault();
  dropdownMenu.classList.toggle("show");
});

// Close dropdown when clicking anywhere else on the page
document.addEventListener("click", function(e) {
  if (!e.target.closest(".dropdown")) {
    dropdownMenu.classList.remove("show");
  }
});


// ===== Arrival Times =====
const busBtnEl = document.getElementById("bus-btn");
const railBtnEl = document.getElementById("rail-btn");
const arrivalsSearchBtn = document.getElementById("arrivals-search-btn");
let selectedAgency = "lametro"; // default = bus

// Toggle between Bus and Train
busBtnEl.addEventListener("click", () => {
  selectedAgency = "lametro";
  busBtnEl.classList.add("active");
  railBtnEl.classList.remove("active");
});

railBtnEl.addEventListener("click", () => {
  selectedAgency = "lametro-rail";
  railBtnEl.classList.add("active");
  busBtnEl.classList.remove("active");
});

// Fetch arrivals from LA Metro API
arrivalsSearchBtn.addEventListener("click", async () => {
  const stopId = document.getElementById("stop-input").value.trim();
  const resultsDiv = document.getElementById("arrivals-results");

  if (!stopId) {
    resultsDiv.innerHTML = `<p class="arrivals-error">Please enter a stop number.</p>`;
    return;
  }

  const stopNum = parseInt(stopId);

  if (isNaN(stopNum) || stopNum < 1 || stopNum > 22) {
    resultsDiv.innerHTML = `<p class="arrivals-error">❌ Invalid stop number. Please enter a number between 1 and 22.</p>`;
    return;
  }

  resultsDiv.innerHTML = `<p class="arrivals-placeholder">⏳ Loading arrivals...</p>`;

  try {
    const url = `https://api.metro.net/agencies/${selectedAgency}/stops/${stopId}/predictions/`;
    const response = await fetch(url);

    if (!response.ok) throw new Error("Stop not found");

    const data = await response.json();

    if (!data.items || data.items.length === 0) {
      resultsDiv.innerHTML = `<p class="arrivals-error">No arrivals found for stop <strong>${stopId}</strong>. Double-check the number.</p>`;
      return;
    }

    let html = `<h3 style="color:white; margin-bottom:12px;">Arrivals for Stop ${stopId}</h3><div class="arrivals-list">`;

    data.items.forEach(item => {
      const minutes = item.minutes === 0 ? "🚨 Arriving now" : `${item.minutes} min`;
      html += `
        <div class="arrival-item">
          <span class="arrival-route">Route ${item.route_id}</span>
          <span class="arrival-direction">${item.run_id || "—"}</span>
          <span class="arrival-time">${minutes}</span>
        </div>`;
    });

    html += `</div>`;
    resultsDiv.innerHTML = html;

  } catch (err) {
    resultsDiv.innerHTML = `<p class="arrivals-error">❌ Could not load arrivals. Check the stop number and try again.</p>`;
  }
});

// ===== Food Access Resources =====

// Tab switching
document.querySelectorAll(".food-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".food-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    document.querySelectorAll(".food-panel").forEach(p => p.style.display = "none");
    document.getElementById(`${tab.dataset.tab}-panel`).style.display = "block";
  });
});

// Search button
document.getElementById("food-search-btn").addEventListener("click", () => {
  const zip = document.getElementById("zip-input").value.trim();

  if (!zip || !/^\d{5}$/.test(zip)) {
    document.getElementById("snap-panel").innerHTML =
      `<p class="food-error">❌ Please enter a valid 5-digit zip code.</p>`;
    return;
  }

  const activeTab = document.querySelector(".food-tab.active").dataset.tab;
  if (activeTab === "snap")    loadSnapStores(zip);
  if (activeTab === "markets") loadFarmersMarkets(zip);
  // Atlas panel is static — no search needed
});

// SNAP Stores — links to official USDA locator with zip pre-filled
function loadSnapStores(zip) {
  const panel = document.getElementById("snap-panel");
  panel.innerHTML = `
    <div class="snap-link-card">
      <p>The USDA SNAP Store Locator lists all <strong>EBT-accepting retailers</strong> near <strong>${zip}</strong>, including grocery stores, supermarkets, and corner stores.</p>
      <button onclick="window.open('https://www.fns.usda.gov/snap/retailer-locator', '_blank')">
        🏪 Find SNAP Stores Near ${zip} ↗
      </button>
    </div>`;
}

// Farmers Markets — USDA free public API, shows EBT/WIC badges
async function loadFarmersMarkets(zip) {
  const panel = document.getElementById("markets-panel");
  panel.innerHTML = `<p class="food-placeholder">⏳ Loading farmers markets...</p>`;

  try {
    const res = await fetch(
      `https://search.ams.usda.gov/farmersmarkets/v1/data.svc/zipSearch?zip=${zip}`
    );
    const data = await res.json();

    if (!data.results || data.results.length === 0) {
      panel.innerHTML = `<p class="food-error">No farmers markets found near ${zip}.</p>`;
      return;
    }

    // Fetch details (EBT/WIC info) for first 6 markets
    const markets = await Promise.all(
      data.results.slice(0, 6).map(async (m) => {
        try {
          const detailRes = await fetch(
            `https://search.ams.usda.gov/farmersmarkets/v1/data.svc/mktDetail?id=${m.id}`
          );
          const detail = await detailRes.json();
          return {
            name: m.marketname,
            address: detail.marketdetails?.Address || "Address not listed",
            snap: detail.marketdetails?.SNAP === "Y",
            wic:  detail.marketdetails?.WIC  === "Y"
          };
        } catch {
          return { name: m.marketname, address: "", snap: false, wic: false };
        }
      })
    );

    let html = `<h3 style="color:white; margin-bottom:12px;">Farmers Markets near ${zip}</h3>
                <div class="food-results-list">`;

    markets.forEach(m => {
      html += `
        <div class="food-result-item">
          <span class="food-result-name">${m.name}</span>
          <div>
            ${m.snap ? '<span class="ebt-badge">✅ EBT/SNAP</span>' : ''}
            ${m.wic  ? '<span class="ebt-badge">✅ WIC</span>'      : ''}
          </div>
          <span class="food-result-address">${m.address}</span>
        </div>`;
    });

    html += `</div>`;
    panel.innerHTML = html;

  } catch (err) {
    panel.innerHTML = `<p class="food-error">❌ Could not load farmers markets. Please try again.</p>`;
  }
}

// Smooth scroll for Arrival Times navbar link
document.addEventListener("DOMContentLoaded", () => {
  const arrivalLink = document.querySelector(".dropdown-menu a[href='#arrivals']");
  if (arrivalLink) {
    arrivalLink.addEventListener("click", (e) => {
      e.preventDefault();
      const section = document.getElementById("arrivals");
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }
});
