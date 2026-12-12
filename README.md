# 🌾 SmartFarm AI Assistant

An AI-powered smart farming solution that brings modern agricultural intelligence to the fingertips of farmers. By leveraging Google's **Gemini API**, this platform offers crop recommendations, weather forecasts, disease detection, irrigation insights, and real-time market prices — all through a sleek, responsive web interface.

---

## 🚀 Features

- 🌱 **AI-Based Crop Recommendations**  
  Suggests the most suitable crops based on region, season, and environmental conditions.

- 🌦️ **Weather Forecast Integration**  
  Provides real-time and forecasted weather data to help farmers plan efficiently.

- 🦠 **Plant Disease Detection**  
  Identifies crop diseases early through AI-driven symptom analysis.

- 💧 **Irrigation & Fertilizer Guidance**  
  Offers optimal irrigation scheduling and fertilizer usage tips.

- 📈 **Real-Time Market Price Tracker**  
  Displays up-to-date crop market prices from verified sources.

- 🤖 **Interactive FarmBot Assistant**  
  A 24/7 intelligent chatbot built with Gemini API to answer farming-related queries.

---

## 🧠 Tech Stack

### 🖥️ Frontend
- [React.js](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/) (for visualization)
- [Lucide Icons](https://lucide.dev/), [React Icons](https://react-icons.github.io/react-icons/)

### ⚙️ Backend
- None yet: the app calls the Gemini and OpenWeather APIs directly from the browser.

### 🤖 AI & APIs
- [Gemini API (Google AI Studio)](https://makersuite.google.com/)

### 🚀 Hosting & DevOps
- [GitHub](https://github.com/)

---

## ⚙️ System Architecture

```
[ User Interaction (Frontend) ]
              ⬇
[ Gemini API – AI Query Processing ]
              ⬇
[ AI-Generated Response ]
              ⬇
[ React + Tailwind UI Rendering ]
```

---

## 🧩 Project Structure

```
smartfarm-ai-assistant/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── CropForm.jsx
│   │   ├── CropList.jsx
│   │   ├── CropRecommendations.jsx
│   │   ├── DiseasePredictor.jsx
│   │   ├── FarmBot.jsx
│   │   ├── MarketPrice.jsx
│   │   ├── Weather.jsx
│   ├── App.jsx
│   ├── main.jsx
├── index.html
├── package.json
├── vite.config.js
```

---

## 🧪 Installation & Running Locally

```bash
# Clone the repository
git clone https://github.com/Digital-Dreamers-07/smart-farm-ai-assistant.git
cd smart-farm-ai-assistant

# Install dependencies
npm install

# Add your Gemini API key
cp .env.example .env      # then edit .env and set VITE_GEMINI_API_KEY

# Start the development server
npm run dev
```

### Deploying to GitHub Pages

`npm run deploy` builds the app and publishes `dist/` to the `gh-pages` branch.
The key in `.env` is baked into the build, so `.env` must exist when you deploy.
Because the key ships to the browser, restrict it in Google Cloud Console to the
site's HTTP referrer (see `.env.example`).

---

## 🌍 Use Cases

- 👨‍🌾 Farmers seeking personalized, data-driven crop planning  
- 🤝 NGOs and Agri-tech startups promoting smart farming  
- 🚜 Precision farming platforms looking to integrate AI  
- 🎓 Academic research and hackathon projects in Agri-AI

---

> **Empowering farmers with technology. Sowing data. Harvesting intelligence.** 🌱
