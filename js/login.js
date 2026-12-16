// ==========================================
// OASIS LOGIN SYSTEM
// Frontend Demonstration Only
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // Get HTML elements
    const loginForm = document.getElementById("login-form");
    const emailInput = document.getElementById("login-email");
    const passwordInput = document.getElementById("login-password");
    const togglePassword = document.getElementById("toggle-password");
    const rememberMe = document.getElementById("remember-me");
    const forgotPassword = document.getElementById("forgot-password");
    const createAccount = document.getElementById("create-account");
    const loginMessage = document.getElementById("login-message");

    const divider = document.querySelector(".login-a-divider");
    const signupPrompt = document.querySelector(".login-a-signup");
    const formWrapper = document.querySelector(".login-a-form-wrapper");

    const welcomeLabel = document.querySelector(".login-a-welcome");
    const heading = formWrapper.querySelector("h2");
    const description = document.querySelector(".login-a-description");
    const footer = document.querySelector(".login-a-footer");

    // Original heading content
    const originalHeading = heading.textContent;
    const originalWelcome = welcomeLabel.textContent;
    const originalDescription = description.textContent;

    // Demo accounts
    const demoAccounts = [
        {
            email: "customer@oasis.demo",
            password: "Oasis123!",
            name: "OASIS Customer",
            role: "Customer"
        },
        {
            email: "admin@oasis.demo",
            password: "Admin123!",
            name: "OASIS Administrator",
            role: "Administrator"
        }
    ];

    let extraView = null;
    let dashboard = null;

    // ======================================
    // DEMO CREDENTIALS
    // ======================================

    const demoNote = document.createElement("details");
    demoNote.className = "login-a-demo-note";

    demoNote.innerHTML = `
        <summary>View demonstration login credentials</summary>
        <p><strong>Customer:</strong> customer@oasis.demo</p>
        <p><strong>Password:</strong> Oasis123!</p>
        <p><strong>Admin:</strong> admin@oasis.demo</p>
        <p><strong>Password:</strong> Admin123!</p>
    `;

    loginForm.parentNode.insertBefore(demoNote, loginForm);

    // ======================================
    // REMEMBER EMAIL
    // ======================================

    const savedEmail = localStorage.getItem("oasisRememberedEmail");

    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberMe.checked = true;
    }

    // ======================================
    // SHOW / HIDE PASSWORD
    // ======================================

    togglePassword.addEventListener("click", function () {

        const isHidden = passwordInput.type === "password";

        passwordInput.type = isHidden ? "text" : "password";

        togglePassword.textContent = isHidden ? "Hide" : "Show";

        togglePassword.setAttribute(
            "aria-pressed",
            String(isHidden)
        );

    });

    // ======================================
    // MESSAGE DISPLAY
    // ======================================

    function showMessage(element, message, type) {

        element.textContent = message;
        element.className = "login-a-message " + type;
        element.hidden = false;

    }

    // ======================================
    // RESTORE LOGIN SCREEN
    // ======================================

    function showLoginScreen() {

        if (extraView) {
            extraView.remove();
            extraView = null;
        }

        if (dashboard) {
            dashboard.remove();
            dashboard = null;
        }

        loginForm.hidden = false;
        divider.hidden = false;
        signupPrompt.hidden = false;
        demoNote.hidden = false;
        loginMessage.hidden = false;

        welcomeLabel.textContent = originalWelcome;
        heading.textContent = originalHeading;
        description.textContent = originalDescription;

        loginMessage.textContent = "";
        loginMessage.hidden = true;

        passwordInput.value = "";
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
        togglePassword.setAttribute("aria-pressed", "false");

    }

    // ======================================
    // FORGOT PASSWORD INTERFACE
    // ======================================

    function showForgotPassword() {

        openExtraView("forgot");

    }

    // ======================================
    // CREATE ACCOUNT INTERFACE
    // ======================================

    function showCreateAccount() {

        openExtraView("signup");

    }

    // ======================================
    // EXTRA INTERFACES
    // ======================================

    function openExtraView(type) {

        showLoginScreen();

        loginForm.hidden = true;
        divider.hidden = true;
        signupPrompt.hidden = true;
        demoNote.hidden = true;
        loginMessage.hidden = true;

        if (type === "forgot") {

            welcomeLabel.textContent = "ACCOUNT RECOVERY";
            heading.textContent = "Reset your password";

            description.textContent =
                "Enter your email address to begin the recovery process.";

            extraView = document.createElement("div");

            extraView.className = "login-a-extra-view";

            extraView.innerHTML = `
                <form id="recovery-form" novalidate>

                    <div class="login-a-field">
                        <label for="recovery-email">Email Address</label>

                        <input
                            type="email"
                            id="recovery-email"
                            placeholder="Enter your registered email"
                            required
                        >
                    </div>

                    <button type="submit" class="login-a-submit">
                        Continue
                    </button>

                    <p id="aux-message"
                       class="login-a-message"
                       role="status"
                       aria-live="polite"></p>

                    <button type="button"
                            class="login-a-secondary-button"
                            id="back-to-login">
                        ← Back to Login
                    </button>

                </form>
            `;

            formWrapper.insertBefore(extraView, footer);

            const recoveryForm =
                document.getElementById("recovery-form");

            recoveryForm.addEventListener("submit", function (event) {

                event.preventDefault();

                const recoveryEmail =
                    document.getElementById("recovery-email");

                if (!recoveryEmail.value.trim() ||
                    !recoveryEmail.checkValidity()) {

                    showMessage(
                        document.getElementById("aux-message"),
                        "Please enter a valid email address.",
                        "error"
                    );

                    return;
                }

                showMessage(
                    document.getElementById("aux-message"),
                    "Your email format is valid. Actual password recovery will be available after backend integration. No reset email has been sent.",
                    "info"
                );

            });

        } else {

            welcomeLabel.textContent = "JOIN OASIS";
            heading.textContent = "Create your account";

            description.textContent =
                "Start planning memorable experiences with OASIS.";

            extraView = document.createElement("div");

            extraView.className = "login-a-extra-view";

            extraView.innerHTML = `
                <form id="signup-form" novalidate>

                    <div class="login-a-field">
                        <label for="signup-name">Full Name</label>

                        <input
                            type="text"
                            id="signup-name"
                            placeholder="Enter your full name"
                            required
                        >
                    </div>

                    <div class="login-a-field">
                        <label for="signup-email">Email Address</label>

                        <input
                            type="email"
                            id="signup-email"
                            placeholder="Enter your email"
                            required
                        >
                    </div>

                    <div class="login-a-field">
                        <label for="signup-password">Password</label>

                        <input
                            type="password"
                            id="signup-password"
                            placeholder="Minimum 8 characters"
                            minlength="8"
                            required
                        >
                    </div>

                    <div class="login-a-field">
                        <label for="confirm-password">
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            id="confirm-password"
                            placeholder="Re-enter your password"
                            required
                        >
                    </div>

                    <label class="login-a-terms">
                        <input type="checkbox" id="signup-terms">
                        I agree to the terms and conditions.
                    </label>

                    <button type="submit" class="login-a-submit">
                        Create Account
                    </button>

                    <p id="aux-message"
                       class="login-a-message"
                       role="status"
                       aria-live="polite"></p>

                    <button type="button"
                            class="login-a-secondary-button"
                            id="back-to-login">
                        ← Back to Login
                    </button>

                </form>
            `;

            formWrapper.insertBefore(extraView, footer);

            const signupForm =
                document.getElementById("signup-form");

            signupForm.addEventListener("submit", function (event) {

                event.preventDefault();

                const name =
                    document.getElementById("signup-name");

                const email =
                    document.getElementById("signup-email");

                const password =
                    document.getElementById("signup-password");

                const confirmPassword =
                    document.getElementById("confirm-password");

                const terms =
                    document.getElementById("signup-terms");

                const message =
                    document.getElementById("aux-message");

                if (!name.value.trim()) {

                    showMessage(message, "Please enter your name.", "error");
                    return;

                }

                if (!email.value.trim() || !email.checkValidity()) {

                    showMessage(message, "Please enter a valid email address.", "error");
                    return;

                }

                if (password.value.length < 8) {

                    showMessage(message, "Password must contain at least 8 characters.", "error");
                    return;

                }

                if (password.value !== confirmPassword.value) {

                    showMessage(message, "Passwords do not match.", "error");
                    return;

                }

                if (!terms.checked) {

                    showMessage(message, "Please accept the terms and conditions.", "error");
                    return;

                }

                showMessage(
                    message,
                    "Your details passed frontend validation! Actual account creation will be available after backend integration. No account has been stored.",
                    "info"
                );

                signupForm.reset();

            });

        }

        document.getElementById("back-to-login")
            .addEventListener("click", showLoginScreen);

    }

    // ======================================
    // LOGIN SUCCESS INTERFACE
    // ======================================

    function showDashboard(account) {

        loginForm.hidden = true;
        divider.hidden = true;
        signupPrompt.hidden = true;
        demoNote.hidden = true;
        loginMessage.hidden = true;

        welcomeLabel.textContent = "LOGIN SUCCESSFUL";

        heading.textContent = "Welcome, " + account.name;

        description.textContent =
            "You are viewing the OASIS " +
            account.role.toLowerCase() +
            " demonstration interface.";

        dashboard = document.createElement("div");

        dashboard.className = "login-a-dashboard";

        const roleMessage = account.role === "Administrator"
            ? "This is the administrator demonstration role. Real booking management and access restrictions require a backend."
            : "You can explore OASIS and prepare event enquiries. Your account and bookings are not stored in this frontend prototype.";

        dashboard.innerHTML = `
            <span class="login-a-role-badge"></span>

            <p class="login-a-dashboard-description"></p>

            <div class="login-a-dashboard-actions">

                <a href="index.html">
                    Explore OASIS
                </a>

                <a href="booking.html">
                    Plan an Event
                </a>

            </div>

            <button type="button"
                    id="logout-button"
                    class="login-a-secondary-button">
                Sign Out
            </button>
        `;

        dashboard.querySelector(".login-a-role-badge").textContent =
            account.role + " Demo";

        dashboard.querySelector(".login-a-dashboard-description")
            .textContent = roleMessage;

        formWrapper.insertBefore(dashboard, footer);

        document.getElementById("logout-button")
            .addEventListener("click", showLoginScreen);

    }

    // ======================================
    // LOGIN FORM VALIDATION
    // ======================================

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = emailInput.value.trim().toLowerCase();
        const password = passwordInput.value;

        if (!email || !emailInput.checkValidity()) {

            showMessage(
                loginMessage,
                "Please enter a valid email address.",
                "error"
            );

            emailInput.focus();
            return;

        }

        if (!password) {

            showMessage(
                loginMessage,
                "Please enter your password.",
                "error"
            );

            passwordInput.focus();
            return;

        }

        const account = demoAccounts.find(function (user) {

            return user.email === email &&
                   user.password === password;

        });

        if (!account) {

            showMessage(
                loginMessage,
                "Invalid demonstration credentials. Please check the demo accounts.",
                "error"
            );

            return;

        }

        // Remember only the email, never the password.
        if (rememberMe.checked) {

            localStorage.setItem("oasisRememberedEmail", email);

        } else {

            localStorage.removeItem("oasisRememberedEmail");

        }

        showDashboard(account);

    });

    // ======================================
    // BUTTON EVENTS
    // ======================================

    forgotPassword.addEventListener("click", showForgotPassword);

    createAccount.addEventListener("click", showCreateAccount);

});
