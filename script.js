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

    // 2. Interactive Fee & Syllabus Checker (Home Page)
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

                // Remove active class from all buttons
                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active");
                }
                e.currentTarget.classList.add("active");

                // Update card text safely using textContent
                if (info) {
                    resultHeading.textContent = info.heading;
                    resultFee.textContent = info.fee;
                    resultSubjects.textContent = info.subjects;
                    resultFocus.textContent = info.focus;
                }
            });
        }
    }

    // 3. Contact Form Validation (Contact Page)
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", function () {
            const parentNameInput = document.getElementById("parent-name");
            const phoneInput = document.getElementById("phone-number");

            const nameValue = parentNameInput.value.trim();
            const phoneValue = phoneInput.value.trim();

            formFeedback.classList.remove("show-error");
            formFeedback.classList.remove("show-success");

            if (nameValue.length < 2 || phoneValue.length < 10) {
                formFeedback.textContent = "Please enter a valid parent name and 10-digit phone number.";
                formFeedback.classList.add("show-error");
            } else {
                formFeedback.textContent = "Thank you, " + nameValue + "! Opening your email app to send the inquiry.";
                formFeedback.classList.add("show-success");
            }
        });
    }
});
                      
