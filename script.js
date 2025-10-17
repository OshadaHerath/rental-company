// Slideshow 
const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function showNextSlide() {
  if(slides.length === 0) return;
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}

setInterval(showNextSlide, 5000);

// Homepage Choose Ride Modal
const chooseRideBtn = document.getElementById("chooseRideBtn");
if (chooseRideBtn) {
  chooseRideBtn.addEventListener("click", () => {
    const chooseRideModalEl = document.getElementById("chooseRideModal");
    if (chooseRideModalEl) {
      const chooseRideModal = new bootstrap.Modal(chooseRideModalEl);
      chooseRideModal.show();
    }
  });
}

const vehicleTypeSelect = document.getElementById("vehicleType");
const driveTypeSelect = document.getElementById("driveType");
if (vehicleTypeSelect && driveTypeSelect) {
  vehicleTypeSelect.addEventListener("change", function() {
    if (this.value === "bike") {
      driveTypeSelect.value = "self";
      driveTypeSelect.disabled = true;
    } else {
      driveTypeSelect.disabled = false;
    }
  });
}

const findRideBtn = document.getElementById("findRideBtn");
if (findRideBtn && vehicleTypeSelect) {
  findRideBtn.addEventListener("click", () => {
    const vehicleType = vehicleTypeSelect.value;
    const driveType = document.getElementById("driveType")?.value;
    const pickupLocation = document.getElementById("pickupLocation")?.value;
    const pickupDate = document.getElementById("pickupDate")?.value;
    const pickupTime = document.getElementById("pickupTime")?.value;
    const returnDate = document.getElementById("returnDate")?.value;


    if (!pickupDate || !returnDate) {
      alert("Please select both pickup and return dates.");
      return;
    }

    // Save data to sessionStorage
    const rentalInfo = {
      vehicleType,
      driveType,
      pickupLocation,
      pickupDate,
      pickupTime,
      returnDate
    };
    sessionStorage.setItem("rentalInfo", JSON.stringify(rentalInfo));

    let url = "#";
    switch (vehicleType) {
      case "car": url = "car.html"; break;
      case "van": url = "van.html"; break;
      case "suv": url = "suv.html"; break;
      case "bike": url = "bike.html"; break;
      default: url = "car.html";
    }
    window.location.href = url;
  });
}


//Car Page Filter Modal 
const filterBtn = document.getElementById("filterBtn");
if (filterBtn) {
  filterBtn.addEventListener("click", () => {
    const filterModalEl = document.getElementById("filterModal");
    if (filterModalEl) {
      const filterModal = new bootstrap.Modal(filterModalEl);
      filterModal.show();
    }
  });
}

const setFilterBtn = document.getElementById("setFilterBtn");
if (setFilterBtn) {
  setFilterBtn.addEventListener("click", function(e) {
    e.preventDefault(); // prevent form submission

    const ac = document.getElementById("acFilter")?.checked;
    const pets = document.getElementById("petsFilter")?.checked;
    const cars = document.querySelectorAll(".car-card");

    cars.forEach(car => {
      const col = car.closest(".col-md-4");
      const hasAC = car.dataset.ac === "true";
      const allowsPets = car.dataset.pets === "true";

      if (
        (!ac || hasAC) &&
        (!pets || allowsPets)
      ) {
        col.style.display = "block";
      } else {
        col.style.display = "none";
      }
    });

    // fix for modal close error
    const filterModalEl = document.getElementById("filterModal");
    if(filterModalEl) {
      const filterModal = bootstrap.Modal.getInstance(filterModalEl);
      if(filterModal) filterModal.hide();
    }
  });
}

// Car Page Booking Modal 
const carImages = document.querySelectorAll(".car-img");
const bookingModalEl = document.getElementById("bookingModal");
const successModalEl = document.getElementById("successModal");

if (carImages.length && bookingModalEl && successModalEl) {
  const bookingModal = new bootstrap.Modal(bookingModalEl);
  const successModal = new bootstrap.Modal(successModalEl);

  carImages.forEach(img => {
    img.addEventListener("click", () => {
      bookingModal.show();
    });
  });

  const confirmBookingBtn = document.getElementById("confirmBookingBtn");
  if(confirmBookingBtn){
    confirmBookingBtn.addEventListener("click", () => {
      bookingModal.hide();
      successModal.show();


      document.getElementById("userName").value = "";
      document.getElementById("userEmail").value = "";
      document.getElementById("userPhone").value = "";
    });
  }
}
//  Price Calculation for cars
if (window.location.pathname.includes("car.html")) {
  const rentalInfo = JSON.parse(sessionStorage.getItem("rentalInfo") || "{}");

  const carImages = document.querySelectorAll(".car-img");
  const bookingModalEl = document.getElementById("bookingModal");

  if (carImages.length && bookingModalEl && rentalInfo.pickupDate && rentalInfo.returnDate) {
    const bookingModal = new bootstrap.Modal(bookingModalEl);

    // Calculate rental days
    const pickupDate = new Date(rentalInfo.pickupDate);
    const returnDate = new Date(rentalInfo.returnDate);
    const dayCount = Math.max(
      1,
      Math.ceil((returnDate - pickupDate) / (1000 * 60 * 60 * 24))
    );

    // Add price details dynamically when user clicks a car
    carImages.forEach(img => {
      img.addEventListener("click", () => {
        const carCard = img.closest(".car-card");
        const carTitle = carCard.querySelector(".card-title").textContent;
        const pricePerDay = parseInt(carCard.dataset.price);

        const chauffeurFeePerDay =
          rentalInfo.driveType === "chauffeur" ? 5000 : 0;

        const total =
          (pricePerDay + chauffeurFeePerDay) * dayCount;

        // Insert price summary above input fields
        const priceSummaryEl = bookingModalEl.querySelector(".price-summary");
        if (priceSummaryEl) priceSummaryEl.remove(); // Remove old one if exists

        const summaryHTML = `
          <div class="price-summary bg-light p-3 rounded mb-3">
            <h6 class="text-center mb-2">Booking Summary</h6>
            <p><strong>Selected Car:</strong> ${carTitle}</p>
            <p><strong>Price per Day:</strong> LKR ${pricePerDay.toLocaleString()}</p>
            ${
              chauffeurFeePerDay
                ? `<p><strong>Chauffeur Fee per Day:</strong> LKR ${chauffeurFeePerDay.toLocaleString()}</p>`
                : ""
            }
            <p><strong>Rental Days:</strong> ${dayCount}</p>
            <hr>
            <p class="fw-bold total-price">Total Price: LKR ${total.toLocaleString()}</p>
          </div>
        `;

        bookingModalEl
          .querySelector(".modal-body")
          .insertAdjacentHTML("afterbegin", summaryHTML);
      });
    });
  }
}


if (chooseRideBtn) {
  chooseRideBtn.addEventListener("click", () => {
    // Reset modal fields every time it opens
    document.getElementById("vehicleType").value = "car";
    document.getElementById("driveType").value = "self";
    document.getElementById("driveType").disabled = false;
    document.getElementById("pickupLocation").value = "";
    document.getElementById("pickupDate").value = "";
    document.getElementById("pickupTime").value = "";
    document.getElementById("returnDate").value = "";

    const chooseRideModalEl = document.getElementById("chooseRideModal");
    if (chooseRideModalEl) {
      const chooseRideModal = new bootstrap.Modal(chooseRideModalEl);
      chooseRideModal.show();
    }
  });
}

// Fix for stuck modal/backdrop issues
document.addEventListener('hidden.bs.modal', function (event) {
  // Remove any leftover modal-backdrop
  const backdrops = document.querySelectorAll('.modal-backdrop');
  backdrops.forEach(backdrop => backdrop.remove());

  // Ensure body scrolling is enabled
  document.body.classList.remove('modal-open');
  document.body.style.overflow = 'auto';
});


//price calculation for van


if (window.location.pathname.includes("van.html")) {
  const rentalInfo = JSON.parse(sessionStorage.getItem("rentalInfo") || "{}");

  const carImages = document.querySelectorAll(".car-img");
  const bookingModalEl = document.getElementById("bookingModal");

  if (carImages.length && bookingModalEl && rentalInfo.pickupDate && rentalInfo.returnDate) {
    const bookingModal = new bootstrap.Modal(bookingModalEl);

    
    const pickupDate = new Date(rentalInfo.pickupDate);
    const returnDate = new Date(rentalInfo.returnDate);
    const dayCount = Math.max(
      1,
      Math.ceil((returnDate - pickupDate) / (1000 * 60 * 60 * 24))
    );

    // Add price details dynamically when user clicks a car
    carImages.forEach(img => {
      img.addEventListener("click", () => {
        const carCard = img.closest(".car-card");
        const carTitle = carCard.querySelector(".card-title").textContent;
        const pricePerDay = parseInt(carCard.dataset.price);

        const chauffeurFeePerDay =
          rentalInfo.driveType === "chauffeur" ? 5000 : 0;

        const total =
          (pricePerDay + chauffeurFeePerDay) * dayCount;

        // Insert price summary above input fields
        const priceSummaryEl = bookingModalEl.querySelector(".price-summary");
        if (priceSummaryEl) priceSummaryEl.remove(); // Remove old one if exists

        const summaryHTML = `
          <div class="price-summary bg-light p-3 rounded mb-3">
            <h6 class="text-center mb-2">Booking Summary</h6>
            <p><strong>Selected Car:</strong> ${carTitle}</p>
            <p><strong>Price per Day:</strong> LKR ${pricePerDay.toLocaleString()}</p>
            ${
              chauffeurFeePerDay
                ? `<p><strong>Chauffeur Fee per Day:</strong> LKR ${chauffeurFeePerDay.toLocaleString()}</p>`
                : ""
            }
            <p><strong>Rental Days:</strong> ${dayCount}</p>
            <hr>
            <p class="fw-bold total-price">Total Price: LKR ${total.toLocaleString()}</p>
          </div>
        `;

        bookingModalEl
          .querySelector(".modal-body")
          .insertAdjacentHTML("afterbegin", summaryHTML);
      });
    });
  }
}

//price calculation for SUV
if (window.location.pathname.includes("suv.html")) {
  const rentalInfo = JSON.parse(sessionStorage.getItem("rentalInfo") || "{}");

  const carImages = document.querySelectorAll(".car-img");
  const bookingModalEl = document.getElementById("bookingModal");

  if (carImages.length && bookingModalEl && rentalInfo.pickupDate && rentalInfo.returnDate) {
    const bookingModal = new bootstrap.Modal(bookingModalEl);

    
    const pickupDate = new Date(rentalInfo.pickupDate);
    const returnDate = new Date(rentalInfo.returnDate);
    const dayCount = Math.max(
      1,
      Math.ceil((returnDate - pickupDate) / (1000 * 60 * 60 * 24))
    );

    // Add price details dynamically when user clicks a car
    carImages.forEach(img => {
      img.addEventListener("click", () => {
        const carCard = img.closest(".suv-card");
        const carTitle = carCard.querySelector(".card-title").textContent;  
        const pricePerDay = parseInt(carCard.dataset.price);

        const chauffeurFeePerDay =
          rentalInfo.driveType === "chauffeur" ? 5000 : 0;

        const total =
          (pricePerDay + chauffeurFeePerDay) * dayCount;


        const priceSummaryEl = bookingModalEl.querySelector(".price-summary");
        if (priceSummaryEl) priceSummaryEl.remove(); 

        const summaryHTML = `
          <div class="price-summary bg-light p-3 rounded mb-3">
            <h6 class="text-center mb-2">Booking Summary</h6>
            <p><strong>Selected Car:</strong> ${carTitle}</p>
            <p><strong>Price per Day:</strong> LKR ${pricePerDay.toLocaleString()}</p>
            ${
              chauffeurFeePerDay
                ? `<p><strong>Chauffeur Fee per Day:</strong> LKR ${chauffeurFeePerDay.toLocaleString()}</p>`
                : ""
            }
            <p><strong>Rental Days:</strong> ${dayCount}</p>
            <hr>
            <p class="fw-bold total-price">Total Price: LKR ${total.toLocaleString()}</p>
          </div>
        `;

        bookingModalEl
          .querySelector(".modal-body")
          .insertAdjacentHTML("afterbegin", summaryHTML);
      });
    });
  }
}

//filter for suv

const suvFilterBtn = document.getElementById("filterBtn");
if (suvFilterBtn) {
  suvFilterBtn.addEventListener("click", () => {
    const filterModalEl = document.getElementById("filterModal");
    if (filterModalEl) {
      const filterModal = new bootstrap.Modal(filterModalEl);
      filterModal.show();
    }
  });
}

const suvSetFilterBtn = document.getElementById("setFilterBtn");
if (suvSetFilterBtn) {
  suvSetFilterBtn.addEventListener("click", function (e) {
    e.preventDefault(); 


    const ac = document.getElementById("acFilter")?.checked;
    const pets = document.getElementById("petsFilter")?.checked;
    const sunroof = document.getElementById("sunroofFilter")?.checked;

    
    const suvs = document.querySelectorAll(".suv-card");

    suvs.forEach(suv => {
      const col = suv.closest(".col-md-4");
      const hasAC = suv.dataset.ac === "true";
      const allowsPets = suv.dataset.pets === "true";
      const hasSunroof = suv.dataset.sunroof === "true";

      // suv filtr
      if (
        (!ac || hasAC) &&
        (!pets || allowsPets) &&
        (!sunroof || hasSunroof)
      ) {
        col.style.display = "block";
      } else {
        col.style.display = "none";
      }
    });

    const filterModalEl = document.getElementById("filterModal");
    if (filterModalEl) {
      const filterModal = bootstrap.Modal.getInstance(filterModalEl);
      if (filterModal) filterModal.hide();
    }
  });
}
document.addEventListener("DOMContentLoaded", () => {
  const scrollDownBtn = document.getElementById("scrollDownBtn");
  if (scrollDownBtn) {
    scrollDownBtn.addEventListener("click", () => {
      const target = document.getElementById("why-choose-us");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      } else {
        console.warn("Target section not found!");
      }
    });
  } else {
    console.warn("Scroll Down button not found!");
  }
});
// Fix mobile vh problem
function setVh() {
  let vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);
}
//viewport error fix
window.addEventListener('resize', setVh);
window.addEventListener('orientationchange', setVh);
setVh(); 