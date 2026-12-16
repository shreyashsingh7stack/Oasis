// ==========================================
// OASIS CONTACT FORM
// Frontend Demonstration Only
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contact-form");
    const feedback = document.getElementById("contact-feedback");

    if (!contactForm || !feedback) {
        return;
    }

    // Get form fields
    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const phoneInput = document.getElementById("contact-phone");
    const subjectInput = document.getElementById("contact-subject");
    const messageInput = document.getElementById("contact-message");

    // Display feedback
    function showFeedback(message, type) {

        feedback.textContent = message;
        feedback.className = "contact-feedback " + type;
        feedback.hidden = false;

    }

    // Validate and process the form
    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();
        const subject = subjectInput.value;
        const message = messageInput.value.trim();

        // Check name
        if (name.length < 2) {

            showFeedback(
                "Please enter your full name.",
                "error"
            );

            nameInput.focus();
            return;

        }

        // Check email
        if (!email || !emailInput.checkValidity()) {

            showFeedback(
                "Please enter a valid email address.",
                "error"
            );

            emailInput.focus();
            return;

        }

        // Validate phone only if provided
        if (phone) {

            const cleanPhone = phone.replace(/[\s-]/g, "");

            const phonePattern = /^(?:\+91)?[6-9]\d{9}$/;

            if (!phonePattern.test(cleanPhone)) {

                showFeedback(
                    "Please enter a valid 10-digit Indian mobile number, optionally with +91.",
                    "error"
                );

                phoneInput.focus();
                return;

            }

        }

        // Check subject
        if (!subject) {

            showFeedback(
                "Please select an enquiry subject.",
                "error"
            );

            subjectInput.focus();
            return;

        }

        // Check message
        if (message.length < 10) {

            showFeedback(
                "Please enter a message containing at least 10 characters.",
                "error"
            );

            messageInput.focus();
            return;

        }

        // Display local confirmation preview
        const confirmation =
            "Thank you, " + name + "!\n\n" +
            "Your enquiry has passed validation.\n" +
            "Subject: " + subject + "\n" +
            "Email: " + email + "\n\n" +
            "This is a frontend demonstration. " +
            "Your message has not been sent or stored.";

        showFeedback(confirmation, "success");

    });

    // Clear old error messages when the user edits the form
    contactForm.addEventListener("input", function () {

        if (feedback.classList.contains("error")) {
            feedback.textContent = "";
            feedback.hidden = true;
        }

    });

    contactForm.addEventListener("change", function () {

        if (feedback.classList.contains("error")) {
            feedback.textContent = "";
            feedback.hidden = true;
        }

    });
    <!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Contact Us | OASIS</title>

    <link rel="stylesheet" href="css/style.css">
</head>

<body>

    <!-- Navigation Bar -->
    <header class="site-header">

        <a href="index.html" class="logo">OASIS<span>.</span></a>

        <button class="menu-toggle"
                id="menu-toggle"
                aria-label="Open navigation menu"
                aria-expanded="false">
            ☰
        </button>

        <nav class="navigation" id="navigation">

            <a href="index.html" class="nav-link">Home</a>
            <a href="services.html" class="nav-link">Services</a>
            <a href="gallery.html" class="nav-link">Gallery</a>
            <a href="budget.html" class="nav-link">Budget</a>
            <a href="about.html" class="nav-link">About Us</a>
            <a href="contact.html" class="nav-link active">Contact</a>
            <a href="login-a.html" class="nav-link">Login</a>

            <a href="booking.html" class="nav-button">
                Plan Your Event
            </a>

        </nav>

    </header>


    <!-- Contact Page -->
    <main class="contact-page">

        <section class="contact-hero">

            <!-- Left Information Section -->
            <div class="contact-info">

                <p class="contact-eyebrow">
                    GET IN TOUCH WITH OASIS
                </p>

                <h1>
                    Let's Talk About
                    <span>Your Next Event.</span>
                </h1>

                <p class="contact-description">
                    Have a question, an idea or simply need some
                    guidance? We'd love to hear from you.
                    Tell us what's on your mind and let's start
                    planning something memorable.
                </p>


                <div class="contact-details">

                    <div class="contact-detail-item">

                        <span class="contact-detail-number">01</span>

                        <div>
                            <h3>Our Location</h3>
                            <p>Indore, Madhya Pradesh, India</p>
                        </div>

                    </div>


                    <div class="contact-detail-item">

                        <span class="contact-detail-number">02</span>

                        <div>
                            <h3>General Enquiries</h3>
                            <p>
                                Use the contact form to share your
                                questions or feedback.
                            </p>
                        </div>

                    </div>


                    <div class="contact-detail-item">

                        <span class="contact-detail-number">03</span>

                        <div>
                            <h3>Planning an Event?</h3>
                            <p>
                                Tell us about your celebration
                                through our booking page.
                            </p>

                            <a href="booking.html">
                                Plan Your Event →
                            </a>
                        </div>

                    </div>

                </div>

            </div>


            <!-- Right Contact Form -->
            <div class="contact-form-container">

                <div class="contact-form-heading">

                    <p>WE'RE LISTENING</p>

                    <h2>Send Us a Message</h2>

                    <span>
                        Fill in the details below and let us know
                        how we can help.
                    </span>

                </div>


                <form id="contact-form" novalidate>

                    <div class="contact-field">

                        <label for="contact-name">
                            Full Name
                        </label>

                        <input
                            type="text"
                            id="contact-name"
                            placeholder="Enter your full name"
                            required
                        >

                    </div>


                    <div class="contact-field">

                        <label for="contact-email">
                            Email Address
                        </label>

                        <input
                            type="email"
                            id="contact-email"
                            placeholder="Enter your email address"
                            required
                        >

                    </div>


                    <div class="contact-field">

                        <label for="contact-phone">
                            Phone Number (Optional)
                        </label>

                        <input
                            type="tel"
                            id="contact-phone"
                            placeholder="Enter your phone number"
                            inputmode="tel"
                        >

                    </div>


                    <div class="contact-field">

                        <label for="contact-subject">
                            Enquiry Subject
                        </label>

                        <select id="contact-subject" required>

                            <option value="" disabled selected>
                                Select a subject
                            </option>

                            <option value="General Enquiry">
                                General Enquiry
                            </option>

                            <option value="Event Services">
                                Event Services
                            </option>

                            <option value="Budget Information">
                                Budget Information
                            </option>

                            <option value="Existing Booking">
                                Existing Booking
                            </option>

                            <option value="Feedback">
                                Feedback
                            </option>

                            <option value="Other">
                                Other
                            </option>

                        </select>

                    </div>


                    <div class="contact-field">

                        <label for="contact-message">
                            Your Message
                        </label>

                        <textarea
                            id="contact-message"
                            rows="5"
                            placeholder="Tell us how we can help..."
                            required
                        ></textarea>

                    </div>


                    <button type="submit" class="contact-submit">
                        Send Message →
                    </button>


                    <div
                        id="contact-feedback"
                        class="contact-feedback"
                        role="status"
                        aria-live="polite"
                        hidden>
                    </div>

                </form>

            </div>

        </section>

    </main>


    <!-- Footer -->
    <footer class="contact-footer">

        <a href="index.html" class="logo">
            OASIS<span>.</span>
        </a>

        <p>
            Thoughtfully Planned. Beautifully Celebrated.
        </p>

        <span>
            © <span id="current-year"></span> OASIS.
            All rights reserved.
        </span>

    </footer>


    <script src="js/script.js" defer></script>
    <script src="js/contact.js" defer></script>
    =================================
// CONTACT MESSAGE CHARACTER COUNTER
// =================================

document.addEventListener("DOMContentLoaded", function () {

    const messageField = document.querySelector(
        '#message, textarea[name="message"]'
    );

    if (!messageField) return;

    // Maximum character limit
    const maxCharacters = 500;

    messageField.setAttribute(
        "maxlength",
        maxCharacters
    );

    // Create character counter
    const counter = document.createElement("small");

    counter.id = "contact-message-counter";
    counter.className = "contact-char-counter";
    counter.setAttribute("aria-live", "polite");

    messageField.insertAdjacentElement(
        "afterend",
        counter
    );

    // Update counter while typing
    function updateCounter() {

        const currentLength = messageField.value.length;

        counter.textContent =
            `${currentLength}/${maxCharacters} characters`;
    }

    messageField.addEventListener(
        "input",
        updateCounter
    );

    updateCounter();

});
</body>
</html>

});
