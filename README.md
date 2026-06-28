# 🔐 Custom Password Generator

A clean, responsive web application designed to help users generate strong, secure, and randomized passwords instantly based on their specific security needs.
[view live demo] (https://mohd-danish09.github.io/Paasword-Generator/)
---

## 📌 Overview
This project was built to solve the common hassle of creating unique passwords for different platforms. Users can customize their passwords dynamically by selecting preferred lengths and toggling specific character types—such as uppercase letters, lowercase letters, numbers, and special symbols—ensuring the output meets any platform's strict security rules.

---

## ✨ Features
* **Dynamic Length Control:** Choose password lengths easily to match specific security requirements.
* **Granular Character Filters:** Explicitly include or exclude uppercase letters, lowercase letters, numbers, and symbols.
* **One-Click Copy to Clipboard:** Instantly copy the generated password without needing to highlight the text manually.
* **Smart UI Feedback:** The copy icon temporarily transforms into a checkmark for 2 seconds to give users a clear, non-intrusive visual confirmation.
* **Fully Responsive UI:** A modern, dark-themed interface built to look and work flawlessly across mobile, tablet, and desktop screens.

---

## 🛠️ Tech Stack
* **HTML5:** For structured, semantic web layout.
* **CSS3:** For a modern dark-mode user interface, custom form inputs, and smooth transition animations.
* **JavaScript (ES6):** For the randomization logic, password generation algorithms, and active UI state management.

---

## 🧠 What I Learned & Challenges Solved
Building this application provided hands-on experience bridging logic with user experience design:
* **Asynchronous UX Patterns:** Used JavaScript’s `setTimeout` API to elegantly handle the temporary 2-second checkmark switch on the copy button, improving overall user feedback.
* **Clipboard API Integration:** Implemented the modern `navigator.clipboard.writeText` API to handle secure, browser-native text copying.
* **Edge-Case Handling:** Designed validation checks to prevent errors if a user attempts to generate a password while keeping all character checkboxes unchecked.
*
