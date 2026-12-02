
document.addEventListener("DOMContentLoaded", function () {

    // 1. Mobile Navigation Menu Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const primaryNav = document.getElementById("primary-nav");

    if (menuToggle && primaryNav) {
        menuToggle.addEventListener("click", function () {
            primaryNav.classList.toggle("open");
            const isExpanded = primaryNav.classList.contains("open");
            menuToggle.setAttribute("aria-expanded", String(isExpanded));
        });
    }

    // 2. Interactive Fee & Syllabus Checker
    const feeData = {
        primary: {
            heading: "Primary Section (Standards 3, 4 & 5)",
            fee: "Monthly Fee: ₹250",
            subjects: "Subjects: English, Science, and Mathematics",
            focus: "Weekly Focus: Basic English reading, neat handwriting, foundational tables, and Saturday revision tests."
        },
        middle: {
            heading: "Middle Section (Standards 6, 7 & 8)",
            fee: "Monthly Fee: ₹350",
            subjects: "Subjects: English, Science, and Mathematics",
            focus: "Weekly Focus: Grammar and paragraph writing, Science diagrams, step-by-step Maths, and weekly tests."
        },
        high: {
            heading: "High School Section (Standard 9)",
            fee: "Monthly Fee: ₹400",
            subjects: "Subjects: English, Science, and Mathematics",
            focus: "Weekly Focus: Exam-style answer writing, syllabus vocabulary mastery, algebra/geometry drills, and weekly tests."
        }
    };

    const filterButtons = document.querySelectorAll(".filter-btn");
    const resultHeading = document.getElementById("result-heading");
    const resultFee = document.getElementById("result-fee");
    const resultSubjects = document.getElementById("result-subjects");
    const resultFocus = document.getElementById("result-focus");

    if (filterButtons.length > 0 && resultHeading) {
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function (e) {
                const selectedGroup = e.currentTarget.getAttribute("data-group");
                const info = feeData[selectedGroup];

                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active");
                }

                e.currentTarget.classList.add("active");

                if (info) {
                    resultHeading.textContent = info.heading;
                    resultFee.textContent = info.fee;
                    resultSubjects.textContent = info.subjects;
                    resultFocus.textContent = info.focus;
                }
            });
        }
    }

    // 3. Contact Form Validation & Email Formatting
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");

    if (contactForm && formFeedback) {

        contactForm.addEventListener("submit", function (event) {

            // Stop the browser from sending raw form data
            event.preventDefault();

            const formData = new FormData(contactForm);

            const nameValue = (formData.get("parentName") || "").trim();
            const phoneValue = (formData.get("phoneNumber") || "").trim();
            const emailValue = (formData.get("parentEmail") || "").trim();
            const standardValue = (formData.get("standardGroup") || "").trim();
            const subjects = formData.getAll("subjects");
            const studentNote = (formData.get("studentNote") || "").trim();

            // Clear previous feedback
            formFeedback.classList.remove("show-error", "show-success");

            // Validate parent name
            if (nameValue.length < 2) {
                formFeedback.textContent = "Please enter a valid parent name.";
                formFeedback.classList.add("show-error");
                return;
            }

            // Validate phone number
            if (!/^\d{10}$/.test(phoneValue)) {
                formFeedback.textContent = "Please enter a valid 10-digit phone number.";
                formFeedback.classList.add("show-error");
                return;
            }

            // Validate email if provided
            if (emailValue && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
                formFeedback.textContent = "Please enter a valid email address.";
                formFeedback.classList.add("show-error");
                return;
            }

            // Get recipient from existing HTML mailto action
            const mailtoAction = contactForm.getAttribute("action") || "";

            if (!mailtoAction.startsWith("mailto:")) {
                formFeedback.textContent = "Email configuration is missing. Please contact us directly.";
                formFeedback.classList.add("show-error");
                return;
            }

            const recipient = mailtoAction.slice(7).split("?")[0];

            // Prepare a readable email subject
            const subject = "New Tuition Admission Enquiry - Anagha's Tuition";

            // Prepare a properly formatted email body
            const body = `
Dear Anagha,

You have received a new admission enquiry through the Anagha's Tuition website.

PARENT DETAILS
------------------------------
Parent's Name: ${nameValue}
Phone Number: ${phoneValue}
Email Address: ${emailValue || "Not provided"}

STUDENT DETAILS
------------------------------
Standard: ${standardValue || "Not selected"}
Subjects Requested: ${subjects.length > 0 ? subjects.join(", ") : "Not selected"}

Additional Notes:
${studentNote || "None"}

------------------------------

This enquiry was submitted through the Anagha's Tuition website.

Regards,
Anagha's Tuition Website
            `.trim();

            // Create the email link
            const mailtoLink =
                "mailto:" + recipient +
                "?subject=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent(body);

            // Show feedback
            formFeedback.textContent =
                "Thank you, " + nameValue +
                "! Opening your email app with the formatted enquiry.";

            formFeedback.classList.add("show-success");

            // Open the user's email application
            window.location.href = mailtoLink;

        });
    }

});

                      
