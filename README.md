# Phone Hunting API - Hot Gadgets JS

This project is a visually appealing and user-friendly web application built to search and explore mobile phone specifications using the Programming Hero Phone API.

## 🚀 Live Demo
*(Insert your hosted link here, e.g., Netlify/Vercel/GitHub Pages link)*

## 🛠️ How I Accomplished the Task
1.  **Architecture:** Built the core structure utilizing semantic HTML5 tags for accessibility and clarity.
2.  **Design System:** Avoided standard UI frameworks and implemented a custom CSS design system relying on variables, Flexbox, and CSS Grid. Adopted a "Glassmorphism" and modern aesthetic to ensure visual appeal, as per instructions.
3.  **Dynamic Rendering:** Harnessed JavaScript to interface with an external API. Search results and deep-dive specifications are securely fetched asynchronously, parsed, and dynamically injected into the DOM.
4.  **User Experience:** Added an animated loader to handle network delays gracefully. A sleek modal was built from scratch to display expanded details when a specific phone card is clicked. Kept initial search results to 12 items to avoid overwhelming the user, with a functional "Show All" toggle.

## 🧠 JS Functionality Used
*   **ES6+ Features:** Utilized Arrow Functions, Template Literals (for interpolating strings and rendering HTML), Optional Chaining (`?.` to safely access nested API data), and Let/Const across the application.
*   **Asynchronous JavaScript:** Used `async/await` and the native `fetch()` API for clean, readable, non-blocking HTTP GET requests to two endpoints:
    *   Phones Search Endpoint: `/api/phones?search={query}`
    *   Phone Detail Endpoint: `/api/phone/{slug}`
*   **DOM Manipulation:**
    *   `document.getElementById`, `document.querySelector`
    *   `document.createElement`, `appendChild` for scalable rendering of phone cards
    *   `innerHTML` and `textContent` mapping
    *   `classList.add()` / `classList.remove()` to toggle visibilities (Modal behavior, loading spinners, "Show All" buttons)
*   **Event Listeners:** `addEventListener('click')` and `addEventListener('keypress')` captured user input for searching and expanding modals.
*   **Array Methods:** `forEach()` to iterate over the returned data array, `slice()` to implement data limits in the frontend.

## 📦 API Reference
- `https://openapi.programming-hero.com/api/phones?search=oppo`
- `https://openapi.programming-hero.com/api/phone/oppo_find_x5-11378`
