# 🌤️ Aether — Weather App

Aether is a responsive weather application built with **React, TypeScript, and Tailwind CSS**. It provides real-time weather information, air quality data, and location-based weather details through the Open-Meteo API.

## ✨ Features

- **City Search:** Search for cities and locations around the world.
- **Current Weather:** View current temperature, weather conditions, and feels-like temperature.
- **Temperature Units:** Switch between Celsius (°C) and Fahrenheit (°F).
- **Weather Details:** View humidity, wind speed, precipitation probability, UV index, visibility, and other weather information.
- **Air Quality:** Get air quality information and air quality index details.
- **Local Date and Time:** Display the local date and time of the selected location.
- **Loading States:** Display loading skeletons while weather data is being retrieved.
- **Error Handling:** Show meaningful error messages with independent retry options.
- **Responsive Design:** Optimized for mobile, tablet, and desktop screens.

## 🛠️ Tech Stack

| Technology     | Purpose                           |
| -------------- | --------------------------------- |
| React          | Building the user interface       |
| TypeScript     | Static typing and safer code      |
| Tailwind CSS   | Styling and responsive design     |
| Vite           | Development server and build tool |
| Lucide React   | Icons                             |
| Open-Meteo API | Weather and air quality data      |
| Git & GitHub   | Version control                   |

## 🌐 APIs

This project uses the following Open-Meteo services:

- [Geocoding API](https://open-meteo.com/en/docs/geocoding-api) — Searches for locations and retrieves coordinates.
- [Weather Forecast API](https://open-meteo.com/en/docs) — Provides current weather and forecast information.
- [Air Quality API](https://open-meteo.com/en/docs/air-quality-api) — Provides air quality information.

The Open-Meteo endpoints used in this project do not require an API key for standard access.

## 🚀 Getting Started

Follow these steps to run Aether locally.

### Prerequisites

- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/lintunyannaing-hash/react-weather-app.git
```

**2. Navigate to the project directory**

```bash
cd react-weather-app
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the local URL**

Vite will display a local development URL in your terminal. Open it in your browser to use the application.

## 📜 Available Scripts

| Command           | Description                                           |
| ----------------- | ----------------------------------------------------- |
| `npm run dev`     | Starts the development server                         |
| `npm run build`   | Runs TypeScript checks and creates a production build |
| `npm run lint`    | Runs ESLint                                           |
| `npm run preview` | Previews the production build locally                 |

## 📁 Project Structure

```text
src/
├── assets/         # Static assets and images
├── components/     # Reusable UI components
├── hooks/          # Custom React hooks
├── services/       # API service functions
├── types/          # TypeScript type definitions
├── utils/          # Helper functions
├── App.tsx         # Main application component
└── main.tsx        # Application entry point
```

## 🧪 Code Quality

Before committing changes, run:

```bash
npm run lint
npm run build
```

Both commands should complete successfully.

## 📌 Project Status

Aether is an ongoing frontend development project built to practice React, TypeScript, API integration, responsive UI development, and Git workflows.

## 📄 License

This project is developed as a personal learning project.
