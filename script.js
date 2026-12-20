// WHITESTONE WEBSITE JAVASCRIPT

// Mobile navigation
const navigation = document.querySelector(".navigation");
const header = document.querySelector(".header");

// Create mobile menu button
const menuButton = document.createElement("button");

menuButton.textContent = "☰";
menuButton.classList.add("menu-button");
menuButton.setAttribute("aria-label", "Toggle navigation");

header.insertBefore(menuButton, navigation);

menuButton.addEventListener("click", function() {
  navigation.classList.toggle("active");
});

// Close navigation after clicking a link
const navLinks = document.querySelectorAll(".navigation a");

navLinks.forEach(function(link) {
  link.addEventListener("click", function() {
    navigation.classList.remove("active");
  });
});

// Footer year
const copyright = document.querySelector(".copyright");

if (copyright) {
  copyright.textContent =
    "© " + new Date().getFullYear() +
    " Whitestone Event Place Demo. Portfolio concept.";
}

const bookingForm = document.getElementById("bookingForm");
const review = document.getElementById("enquiryReview");
const reviewButton = document.getElementById("reviewEnquiry");
const reviewHeading = document.getElementById("reviewHeading");
const draft = document.getElementById("enquiryDraft");
const dateInput = document.getElementById("eventDate");
const nameInput = document.getElementById("fullName");
const phoneInput = document.getElementById("phone");
const continueLink = document.getElementById("openWhatsApp");

function refreshMinimumDate() {
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    dateInput.min = `${today.getFullYear()}-${month}-${day}`;
}

function clearReview() {
    review.hidden = true;
    draft.textContent = "";
    continueLink.removeAttribute("href");
}

refreshMinimumDate();
reviewButton.disabled = false;
dateInput.addEventListener("focus", refreshMinimumDate);

bookingForm.addEventListener("input", (event) => {
    event.target.setCustomValidity("");
    clearReview();
});

bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearReview();
    refreshMinimumDate();

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    nameInput.setCustomValidity(name ? "" : "Please enter your name.");
    phoneInput.setCustomValidity(/[0-9]/.test(phone) ? "" : "Please enter a phone number.");
    if (!bookingForm.reportValidity()) return;

    const details = document.getElementById("message").value.trim();
    const type = document.getElementById("eventType").value;
    const [year, month, day] = dateInput.value.split("-");
    const body = [
        "Hello Whitestone Event Place! I'd like to make a booking enquiry.", "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Event: ${type}`,
        `Event date: ${day}/${month}/${year}`,
        ...(details ? [`Details: ${details}`] : []),
    ].join("\n");

    draft.textContent = body;
    const url = new URL("https://wa.me/2348093600009");
    url.searchParams.set("text", body);
    continueLink.href = url.toString();
    review.hidden = false;
    reviewHeading.focus();
});

document.getElementById("editEnquiry").addEventListener("click", () => {
    clearReview();
    nameInput.focus();
});
