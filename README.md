# CarPooling — Premium Carpooling & Cost-Splitting App

CarPooling is a modern, frontend-only Single Page Application (SPA) designed to replicate the core mechanics of platforms like BlaBlaCar. It is tailored for city-to-city travel in India (e.g., Delhi, Mumbai, Bangalore, Pune), featuring a seamless search interface, dynamic cost-splitting algorithms, custom preferences, and interactive passenger dashboards.

The application uses **Nunjucks templating** on the client-side to render components dynamically and features a custom-built, modern glassmorphic dark-theme design.

---

## 🚀 Live Demo & Hosting
The application is deployed on Vercel and can be accessed live at:
👉 **[https://carpooling-ride-sharing.vercel.app/](https://carpooling-ride-sharing.vercel.app/)**

You can also run it locally with zero configuration.

---

## ✨ Features

### 1. Advanced Search & Autocomplete
*   **Intelligent Location Matching**: Search with city suggestions for major Indian hubs.
*   **Flexible Filters**: Refine search results by price range, departure time slot (Morning, Afternoon, Evening, Night), and preferences.
*   **Sorting**: Sort rides by price (low-to-high, high-to-low), earliest departure time, or driver rating.

### 2. Interactive Route & Driver Detail Page
*   **Visual Route Map**: Visual presentation of route stops, duration, and distance.
*   **Verified Profiles**: View driver verification badges, average ratings, total rides completed, and reviews.
*   **Preferences Toggles**: Real-time status for smoking allowance, music, pet friendliness, and luggage capacity.

### 3. Dynamic Cost-Splitting Engine
*   **Toll & Fuel Division**: Split toll taxes and estimated fuel costs dynamically based on the number of passengers sharing the ride.
*   **Solo Comparison**: View exact savings compared to traveling solo.
*   **Instant Seat Selection**: Multi-seat booking selector that updates pricing and breakdowns in real time.

### 4. Interactive Dashboard
*   **Earnings & Savings Trackers**: View total earnings as a driver or total spending as a passenger.
*   **Published Rides Panel**: Monitor your active ride offers, view how many seats are booked, and navigate to details.
*   **Passenger Booking Log**: View your booked trips and their reservation statuses.

### 5. Multi-Step Publish Flow
*   **Route Setup**: Easily input start, destination, date, time, and stopovers.
*   **Vehicle & Seat Management**: Input car model and available seat capacity.
*   **Cost Details**: Set seat prices and list estimated toll/fuel costs to activate the cost-splitting calculator.
*   **Preferences Selection**: Fast toggles for pets, music, smoking, and luggage limits.

### 6. Authentication & Local Persistence
*   **Mock Auth Session**: Sign up or log in to manage your identity (Demo Credentials: `rahul@email.com` / `pass123`).
*   **State Management**: Real-time mock DB using `localStorage` to persist users, rides, reviews, and bookings across sessions.

---

## 🛠️ Technology Stack
*   **Core Logic**: JavaScript (ES6+), Nunjucks Template Engine (browser version)
*   **Styling**: Vanilla CSS3 custom design system (custom variables, glassmorphism, fluid animations, full responsiveness)
*   **State & Persistence**: Web Storage API (`localStorage`)
*   **Development Tools**: Node.js, `live-server`
*   **Deployment Configuration**: Vercel Serverless routing/headers (`vercel.json`)
*   **Hosting**: Vercel Integration

---

## 📂 Project Structure
```text
Carpooling/
├── css/
│   └── styles.css              # Glassmorphic CSS design system and variables
├── js/
│   ├── app.js                 # Router, page controller, and event handlers
│   ├── components.js          # Component-level render logic wrappers
│   ├── data.js                # LocalStorage state management and seed data
│   ├── template-engine.js     # Nunjucks setup and custom filters
│   └── utils.js               # Date helpers, rating, and cost-split math
├── templates/                 # Nunjucks .njk template files
│   ├── components/            # Reusable UI parts (Navbar, Ride Cards, etc.)
│   └── pages/                 # Full pages (Search, Home, Dashboard, etc.)
├── index.html                 # Main HTML single-page shell
├── package.json               # Dev scripts and server dependencies
└── vercel.json                # Vercel deployment routing/caching configurations
```

---

## ⚙️ How to Run Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### Installation
1. Clone the repository:
   ```bash
    git clone https://github.com/Sun1603/Carpooling-Ride-Sharing.git
    cd Carpooling-Ride-Sharing
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Start the Server
Run the local development server:
```bash
npm start
```
This will start the server and automatically launch `http://localhost:3000` in your web browser.

---

## 🛡️ License
This project is licensed under the MIT License - see the LICENSE file for details.
