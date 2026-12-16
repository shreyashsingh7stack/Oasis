// =================================
// GLOBAL NAVIGATION
// =================================

const menuToggle = document.getElementById("menu-toggle");

const navigation = document.getElementById("navigation");

const siteHeader = document.querySelector(".site-header");


if (menuToggle && navigation) {

    // Function to close the mobile menu

    function closeNavigation() {

        navigation.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

    }


    // Open and close menu

    menuToggle.addEventListener("click", function () {

        const isOpen = navigation.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // Close after selecting a navigation link

    const navLinks = document.querySelectorAll(".navigation a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", closeNavigation);

    });


    // Close when clicking outside navigation

    document.addEventListener("click", function (event) {

        if (
            siteHeader &&
            !siteHeader.contains(event.target)
        ) {

            closeNavigation();

        }

    });


    // Close using Escape key

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeNavigation();

        }

    });


    // Close when returning to desktop screen size

    window.addEventListener("resize", function () {

        if (window.innerWidth > 700) {

            closeNavigation();

        }

    });

}


// =================================
// AUTOMATIC COPYRIGHT YEAR
// =================================

const yearElement = document.getElementById("current-year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}    // =================================
// EVENT IMAGE LIGHTBOX
// =================================

const lightbox = document.getElementById("image-lightbox");

const lightboxImage = document.getElementById("lightbox-image");

const lightboxClose = document.getElementById("lightbox-close");

const galleryButtons = document.querySelectorAll(".gallery-thumb");


// Open image when a thumbnail is clicked

galleryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const imageSource = button.getAttribute("data-image");

        const imageDescription = button.getAttribute("data-alt");

        lightboxImage.src = imageSource;

        lightboxImage.alt = imageDescription;

        lightbox.hidden = false;

        document.body.style.overflow = "hidden";

        lightboxClose.focus();

    });

});


// Close lightbox

function closeLightbox() {

    lightbox.hidden = true;

    lightboxImage.src = "";

    document.body.style.overflow = "";

}


// Close button

if (lightbox && lightboxClose) {

    lightboxClose.addEventListener("click", closeLightbox);


    // Close when clicking the dark background

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });


    // Close using Escape key

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && !lightbox.hidden) {

            closeLightbox();

        }

    });

}
// =================================
// OASIS BOOKING FORM
// =================================

const bookingForm = document.getElementById("booking-form");

if (bookingForm) {

    const eventSelect = document.getElementById("event-type");

    const serviceCheckboxes =
        document.querySelectorAll('input[name="services"]');

    const prefillNote = document.getElementById("prefill-note");

    const confirmation =
        document.getElementById("booking-confirmation");


    // Read information from the URL

    const urlParameters =
        new URLSearchParams(window.location.search);


    // =================================
    // AUTOMATIC EVENT SELECTION
    // =================================

    const eventLabels = {

        birthday: "Birthday",
        corporate: "Corporate Event",
        college: "College Event",
        wedding: "Wedding",
        anniversary: "Anniversary",
        private: "Private Celebration"

    };


    const selectedEvent = urlParameters.get("event");


    if (eventLabels[selectedEvent]) {

        eventSelect.value = selectedEvent;

        prefillNote.textContent =
            "Event selected from your previous page: " +
            eventLabels[selectedEvent];

        prefillNote.hidden = false;

    }


    // =================================
    // AUTOMATIC SERVICE SELECTION
    // =================================

    const serviceLabels = {

        venue: "Venue & Location",
        decoration: "Decoration & Themes",
        catering: "Food & Catering",
        photography: "Photography & Videography",
        entertainment: "Entertainment",
        coordination: "Event Coordination"

    };


    const selectedService = urlParameters.get("service");


    if (serviceLabels[selectedService]) {

        serviceCheckboxes.forEach(function (checkbox) {

            if (checkbox.value === selectedService) {

                checkbox.checked = true;

            }

        });

        prefillNote.textContent =
            "Service selected from your previous page: " +
            serviceLabels[selectedService];

        prefillNote.hidden = false;

    }


    // =================================
    // SET MINIMUM EVENT DATE
    // =================================

    const eventDateInput = document.getElementById("event-date");

    const today = new Date();

    const localYear = today.getFullYear();

    const localMonth = String(today.getMonth() + 1).padStart(2, "0");

    const localDay = String(today.getDate()).padStart(2, "0");

    const minimumDate = localYear + "-" + localMonth + "-" + localDay;

    eventDateInput.min = minimumDate;


    // =================================
    // FORM SUBMISSION
    // =================================

    bookingForm.addEventListener("submit", function (event) {

        // Prevent the browser from sending the form to a server

        event.preventDefault();


        // Check all required fields

        if (!bookingForm.checkValidity()) {

            bookingForm.reportValidity();

            return;

        }


        // Collect the form information

        const formData = new FormData(bookingForm);


        const name = formData.get("fullName");

        const eventType = eventSelect.options[
            eventSelect.selectedIndex
        ].text;

        const eventDate = formData.get("eventDate");

        const guests = formData.get("guestCount");

        const budget = formData.get("eventBudget");


        // Get selected services

        const selectedServices = formData.getAll("services");


        const serviceNames = selectedServices.map(function (service) {

            return serviceLabels[service];

        });


        // Display the event information

        document.getElementById("confirmation-message").textContent =
            "Thank you, " + name +
            ". Your enquiry preview has been prepared.";


        document.getElementById("summary-event").textContent =
            "Event Type: " + eventType;


        document.getElementById("summary-date").textContent =
            "Event Date: " + eventDate;


        document.getElementById("summary-guests").textContent =
            "Expected Guests: " + guests;


        document.getElementById("summary-budget").textContent =
            "Preferred Budget: " + budget;


        document.getElementById("summary-services").textContent =
            "Services: " +
            (serviceNames.length > 0
                ? serviceNames.join(", ")
                : "Not specified");


        // Hide form and display confirmation

        bookingForm.hidden = true;

        confirmation.hidden = false;


        // Scroll to confirmation

        confirmation.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });


    // =================================
    // EDIT ENQUIRY BUTTON
    // =================================

    const editButton = document.getElementById("edit-enquiry");

    editButton.addEventListener("click", function () {

        confirmation.hidden = true;

        bookingForm.hidden = false;

        bookingForm.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

}
// =================================
// OASIS GALLERY FILTERS
// =================================

const galleryItems = document.querySelectorAll(".gallery-item");

const filterButtons = document.querySelectorAll(".gallery-filter");

const galleryCount = document.getElementById("gallery-count");

const galleryEmpty = document.getElementById("gallery-empty");


// Category names for display

const galleryCategoryNames = {

    all: "All Events",
    birthdays: "Birthdays",
    corporate: "Corporate",
    college: "College",
    weddings: "Weddings",
    anniversaries: "Anniversaries",
    private: "Private Events"

};


// =================================
// FILTER GALLERY
// =================================

function filterGallery(category) {

    let visibleCount = 0;

    galleryItems.forEach(function (item) {

        const itemCategory = item.dataset.category;

        const shouldShow =
            category === "all" || itemCategory === category;

        item.hidden = !shouldShow;

        if (shouldShow) {

            visibleCount++;

        }

    });


    // Update active filter button

    filterButtons.forEach(function (button) {

        const isActive = button.dataset.filter === category;

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", isActive);

    });


    // Update photograph count

    if (galleryCount) {

        galleryCount.textContent =
            "Showing " + visibleCount + " photographs";

    }


    // Show message if no photographs exist

    if (galleryEmpty) {

        galleryEmpty.hidden = visibleCount !== 0;

    }

}


// =================================
// FILTER BUTTON CLICK EVENTS
// =================================

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedCategory = button.dataset.filter;

        filterGallery(selectedCategory);

    });

});


// =================================
// READ CATEGORY FROM URL
// =================================

const galleryURLParameters =
    new URLSearchParams(window.location.search);

const requestedCategory =
    galleryURLParameters.get("category");


// Check whether the URL category is valid

if (Object.prototype.hasOwnProperty.call(
    galleryCategoryNames,
    requestedCategory
)) {

    filterGallery(requestedCategory);

} else {

    filterGallery("all");

}
// =================================
// OASIS QUICK BUDGET CALCULATOR
// =================================


// Create the floating calculator automatically

document.body.insertAdjacentHTML("beforeend", `

    <button
        id="quick-budget-toggle"
        class="quick-budget-toggle"
        type="button"
        aria-expanded="false">

        ₹ Quick Budget

    </button>


    <aside
        id="quick-budget-panel"
        class="quick-budget-panel"
        hidden>

        <div class="quick-budget-header">

            <div>

                <p class="eyebrow">OASIS / QUICK PLANNER</p>

                <h2>Estimate Your Budget</h2>

            </div>

            <button
                id="quick-budget-close"
                type="button"
                aria-label="Close calculator">

                &times;

            </button>

        </div>


        <form id="quick-budget-form">

            <label for="quick-event">
                Event Type
            </label>

            <select id="quick-event" required>

                <option value="birthday">Birthday</option>

                <option value="corporate">Corporate Event</option>

                <option value="college">College Event</option>

                <option value="wedding">Wedding</option>

                <option value="anniversary">Anniversary</option>

                <option value="private">Private Celebration</option>

            </select>


            <label for="quick-guests">
                Expected Guests
            </label>

            <input
                type="number"
                id="quick-guests"
                min="1"
                max="10000"
                value="100"
                required>


            <label for="quick-decoration">
                Decoration
            </label>

            <select id="quick-decoration">

                <option value="basic">Basic</option>

                <option value="signature" selected>
                    Signature
                </option>

                <option value="premium">Premium</option>

            </select>


            <label for="quick-catering">
                Catering
            </label>

            <select id="quick-catering">

                <option value="none">No Catering</option>

                <option value="basic">Basic</option>

                <option value="standard" selected>
                    Standard
                </option>

                <option value="premium">Premium</option>

            </select>


            <button
                type="submit"
                class="quick-budget-calculate">

                Calculate Estimate

            </button>

        </form>


        <div
            id="quick-budget-result"
            class="quick-budget-result"
            hidden>

            <p>YOUR INDICATIVE BUDGET</p>

            <h3 id="quick-budget-total"></h3>

            <a
                href="budget.html"
                id="quick-budget-details">

                Build Detailed Estimate ↗

            </a>

        </div>


        <p class="quick-budget-disclaimer">
            Illustrative project estimate only.
        </p>

    </aside>

`);
// =================================
// SHARED BUDGET CALCULATION ENGINE
// =================================


// Illustrative pricing assumptions

const oasisPrices = {

    event: {

        birthday: 5000,
        corporate: 15000,
        college: 12000,
        wedding: 25000,
        anniversary: 8000,
        private: 6000

    },

    venue: {

        none: 0,
        basic: 8000,
        standard: 15000,
        premium: 28000

    },

    decoration: {

        basic: 5000,
        signature: 12000,
        premium: 25000

    },

    catering: {

        none: 0,
        basic: 250,
        standard: 450,
        premium: 700

    },

    photography: {

        none: 0,
        basic: 8000,
        full: 18000

    },

    entertainment: {

        none: 0,
        dj: 8000,
        live: 20000

    }

};


// Currency formatting

function oasisFormatCurrency(amount) {

    return new Intl.NumberFormat("en-IN", {

        style: "currency",

        currency: "INR",

        maximumFractionDigits: 0

    }).format(amount);

}


// Event labels

const oasisEventNames = {

    birthday: "Birthday",
    corporate: "Corporate Event",
    college: "College Event",
    wedding: "Wedding",
    anniversary: "Anniversary",
    private: "Private Celebration"

};


// =================================
// CALCULATE ESTIMATE
// =================================

function calculateOasisEstimate(details) {

    const guests = Number(details.guests);

    const breakdown = {

        "Event Planning": oasisPrices.event[details.event],

        "Venue": oasisPrices.venue[details.venue],

        "Decoration": oasisPrices.decoration[details.decoration],

        "Catering": oasisPrices.catering[details.catering] * guests,

        "Photography": oasisPrices.photography[details.photography],

        "Entertainment": oasisPrices.entertainment[details.entertainment]

    };


    // Add all costs

    const subtotal = Object.values(breakdown).reduce(

        function (total, amount) {

            return total + amount;

        },

        0

    );


    // Illustrative coordination allowance

    const coordination = Math.round(subtotal * 0.08);


    breakdown["Event Coordination"] = coordination;


    const total = subtotal + coordination;


    // Estimate range: 10% below and above the calculated amount

    const minimum = Math.round(total * 0.9);

    const maximum = Math.round(total * 1.1);


    return {

        breakdown: breakdown,

        subtotal: subtotal,

        coordination: coordination,

        minimum: minimum,

        maximum: maximum

    };

}


// =================================
// QUICK CALCULATOR FUNCTIONALITY
// =================================

const quickBudgetForm =
    document.getElementById("quick-budget-form");


if (quickBudgetForm) {

    const quickPanel =
        document.getElementById("quick-budget-panel");

    const quickToggle =
        document.getElementById("quick-budget-toggle");

    const quickClose =
        document.getElementById("quick-budget-close");

    const quickResult =
        document.getElementById("quick-budget-result");


    // Open calculator

    quickToggle.addEventListener("click", function () {

        quickPanel.hidden = !quickPanel.hidden;

        quickToggle.setAttribute(
            "aria-expanded",
            String(!quickPanel.hidden)
        );

    });


    // Close calculator

    quickClose.addEventListener("click", function () {

        quickPanel.hidden = true;

        quickToggle.setAttribute("aria-expanded", "false");

    });


    // Calculate quick estimate

    quickBudgetForm.addEventListener("submit", function (event) {

        event.preventDefault();


        const details = {

            event: document.getElementById("quick-event").value,

            guests: document.getElementById("quick-guests").value,

            venue: "none",

            decoration:
                document.getElementById("quick-decoration").value,

            catering:
                document.getElementById("quick-catering").value,

            photography: "none",

            entertainment: "none"

        };


        const estimate = calculateOasisEstimate(details);


        document.getElementById("quick-budget-total").textContent =

            oasisFormatCurrency(estimate.minimum) +

            " - " +

            oasisFormatCurrency(estimate.maximum);


        quickResult.hidden = false;


        // Store selections for the detailed estimator

        sessionStorage.setItem(

            "oasisBudgetDetails",

            JSON.stringify(details)

        );


        // Prepare detailed calculator link

        const detailsURL = new URL(

            "budget.html",

            window.location.href

        );


        Object.keys(details).forEach(function (key) {

            detailsURL.searchParams.set(key, details[key]);

        });


        document.getElementById("quick-budget-details").href =
            detailsURL.href;

    });


    // Close with Escape

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && !quickPanel.hidden) {

            quickPanel.hidden = true;

            quickToggle.setAttribute("aria-expanded", "false");

        }

    });

}
// =================================
// FULL BUDGET ESTIMATOR
// =================================

const fullBudgetForm = document.getElementById("budget-form");


if (fullBudgetForm) {

    const budgetEvent = document.getElementById("budget-event");

    const budgetGuests = document.getElementById("budget-guests");

    const budgetVenue = document.getElementById("budget-venue");

    const budgetDecoration =
        document.getElementById("budget-decoration");

    const budgetCatering =
        document.getElementById("budget-catering");

    const budgetPhotography =
        document.getElementById("budget-photography");

    const budgetEntertainment =
        document.getElementById("budget-entertainment");


    const budgetResult = document.getElementById("budget-result");

    const budgetPlaceholder =
        document.getElementById("budget-placeholder");


    // =================================
    // RESTORE PREVIOUS SELECTIONS
    // =================================

    const savedBudgetDetails = sessionStorage.getItem(
        "oasisBudgetDetails"
    );

    const budgetURLParameters = new URLSearchParams(
        window.location.search
    );


    if (savedBudgetDetails) {

        try {

            const saved = JSON.parse(savedBudgetDetails);

            if (saved.event) budgetEvent.value = saved.event;

            if (saved.guests) budgetGuests.value = saved.guests;

            if (saved.venue) budgetVenue.value = saved.venue;

            if (saved.decoration) {
                budgetDecoration.value = saved.decoration;
            }

            if (saved.catering) {
                budgetCatering.value = saved.catering;
            }

            if (saved.photography) {
                budgetPhotography.value = saved.photography;
            }

            if (saved.entertainment) {
                budgetEntertainment.value = saved.entertainment;
            }

        } catch (error) {

            console.error("Could not restore budget selections.", error);

        }

    }


    // URL parameters take priority over saved values

    ["event", "guests", "venue", "decoration", "catering",
     "photography", "entertainment"].forEach(function (key) {

        const value = budgetURLParameters.get(key);

        if (!value) return;

        const field = document.getElementById("budget-" + key);

        if (field) {

            field.value = value;

        }

    });


    // =================================
    // CALCULATE FULL BUDGET
    // =================================

    fullBudgetForm.addEventListener("submit", function (event) {

        event.preventDefault();


        if (!fullBudgetForm.checkValidity()) {

            fullBudgetForm.reportValidity();

            return;

        }


        const details = {

            event: budgetEvent.value,

            guests: budgetGuests.value,

            venue: budgetVenue.value,

            decoration: budgetDecoration.value,

            catering: budgetCatering.value,

            photography: budgetPhotography.value,

            entertainment: budgetEntertainment.value

        };


        const estimate = calculateOasisEstimate(details);


        // Save selections

        sessionStorage.setItem(

            "oasisBudgetDetails",

            JSON.stringify(details)

        );


        // Display total range

        document.getElementById("budget-total").textContent =

            oasisFormatCurrency(estimate.minimum) +

            " - " +

            oasisFormatCurrency(estimate.maximum);


        // Display itemised breakdown

        const breakdownContainer =
            document.getElementById("budget-breakdown-list");

        breakdownContainer.innerHTML = "";


        Object.entries(estimate.breakdown).forEach(function (entry) {

            const row = document.createElement("div");

            row.className = "budget-breakdown-row";


            const name = document.createElement("span");

            name.textContent = entry[0];


            const amount = document.createElement("span");

            amount.textContent = oasisFormatCurrency(entry[1]);


            row.appendChild(name);

            row.appendChild(amount);

            breakdownContainer.appendChild(row);

        });


        // Build booking URL

        const bookingURL = new URL(

            "booking.html",

            window.location.href

        );


        bookingURL.searchParams.set("event", details.event);

        bookingURL.searchParams.set("guests", details.guests);

        bookingURL.searchParams.set(
            "estimate",
            oasisFormatCurrency(estimate.minimum) +
            " - " +
            oasisFormatCurrency(estimate.maximum)
        );


        document.getElementById("budget-booking-link").href =
            bookingURL.href;


        // Display results

        budgetPlaceholder.hidden = true;

        budgetResult.hidden = false;


        budgetResult.scrollIntoView({

            behavior: "smooth",

            block: "nearest"

        });

    });


    // =================================
    // RESET CALCULATOR
    // =================================

    document.getElementById("budget-reset").addEventListener(
        "click",

        function () {

            fullBudgetForm.reset();

            sessionStorage.removeItem("oasisBudgetDetails");

            budgetResult.hidden = true;

            budgetPlaceholder.hidden = false;

        }

    );

}
// =================================
// BUDGET TO BOOKING CONNECTION
// =================================

const budgetBookingForm = document.getElementById("booking-form");


if (budgetBookingForm) {

    const bookingURLParameters = new URLSearchParams(
        window.location.search
    );


    const selectedEvent = bookingURLParameters.get("event");

    const selectedGuests = bookingURLParameters.get("guests");

    const selectedEstimate = bookingURLParameters.get("estimate");


    // Fill event type

    if (selectedEvent &&
        document.getElementById("event-type").querySelector(
            'option[value="' + selectedEvent + '"]'
        )) {

        document.getElementById("event-type").value = selectedEvent;

    }


    // Fill guest count

    if (selectedGuests) {

        document.getElementById("guest-count").value = selectedGuests;

    }


    // Add estimate to additional requirements

    if (selectedEstimate) {

        const additionalDetails =
            document.getElementById("additional-details");

        additionalDetails.value =

            "Indicative budget estimate from OASIS calculator: " +

            selectedEstimate +

            "\n\nAdditional requirements: ";

    }


}