🚗 Vehicle Route Tracker (React + Leaflet)

A responsive vehicle tracking web app that animates a vehicle’s movement along a route on an interactive map using React Leaflet.
This project was created as part of the Full Stack Development assignment.

🌍 Live Demo
🔗 Deployed Link: [https://vehicle-tracker-virid.vercel.app/]
📦 GitHub Repository: [https://github.com/samba38/Vehicle-Tracker.git]
📄 Resume: [https://drive.google.com/file/d/13jC3WUdWzF2kXxeViMAvDvWmuowV_iLa/view?usp=drive_link]
🎥 Loom Demo Video (5 mins): [https://www.loom.com/share/a53b7f9fbbb545f18117448278a89f5d]

🧭 Overview
This project visualizes a vehicle’s path on a map using real GPS coordinates from a JSON file.
It simulates real-time movement, calculates live speed, and provides play/pause/reset controls.

✨ Features
🗺️ Live map rendering with OpenStreetMap tiles
🚘 Animated vehicle marker that moves smoothly along a predefined route
📈 Real-time speed calculation using timestamps (km/h)
▶️ Play / Pause / Reset controls for animation
📱 Fully responsive design with a mobile viewport height fix
💡 Custom Leaflet icons and emoji-based car markers


🧩 Project Structure
📦 vehicle-tracker
├── public/
│   ├── dummy-route.json          # Route data (lat, lng, timestamp)
├── src/
│   ├── App.jsx                   # Root component, renders VehicleTracker
│   ├── VehicleMap.jsx            # Core tracker component with map and controls
│   ├── AnimatedMarker.jsx        # Handles smooth vehicle animation & rotation
│   ├── fixLeafletIcons.js        # Fix for default Leaflet marker asset loading
│   ├── utils.js                  # Haversine formula & speed calculation logic
│   ├── styles.css                # All responsive styles and layout
│   ├── index.js / main.jsx       # React app entry point
└── README.md

⚙️ How It Works
The app loads GPS points from dummy-route.json located in the public folder.
It renders a Leaflet map centered on Hyderabad.
The AnimatedMarker component interpolates vehicle position for smooth movement.
The calculateSpeedKmH function computes real-time speed between two coordinates.
UI controls allow the user to Play, Pause, or Reset the journey.

VehicleMap.jsx
Loads route data from dummy-route.json
Controls animation logic (play/pause/reset)
Uses React Leaflet components (MapContainer, Polyline, Popup)
Calculates vehicle speed dynamically
Implements mobile height fix for small screens

AnimatedMarker.jsx
Animates marker movement between coordinates
Calculates bearing (rotation) for direction
Smooth animation using requestAnimationFrame

fixLeafletIcons.js
Fixes Leaflet’s default icon issue when using bundlers like Vite or React scripts.

utils.js
haversineDistanceKm() – Calculates distance between two coordinates.
calculateSpeedKmH() – Computes speed (km/h) using timestamps.

styles.css
Includes all layout, map, control panel, and media query styles.
Uses a CSS variable --vh to fix mobile 100vh viewport height issue.

🧠 Tech Stack
| Technology    | Purpose                  |
| ------------- | ------------------------ |
| React.js      | UI & component logic     |
| React Leaflet | Map rendering & controls |
| Leaflet.js    | Map visualization        |
| CSS3          | Responsive design        |
| JSON          | Dummy route data         |
