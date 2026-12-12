import { useState, useEffect } from "react";
import { HashRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import CropForm from "./components/CropForm";
import CropRecommendations from "./components/CropRecommendations";
import Loader from "./components/Loader";
import Weather from "./components/Weather";
import MarketPrice from "./components/MarketPrice";
import CropList from "./components/CropList";
import DiseasePredictor from "./components/DiseasePredictor";
import Home from "./components/Home";
import FarmBot from "./components/FarmBot";
import Feature from "./components/Features";
import Reviews from "./components/Reviews";
import Mission from "./components/Mission";
import Footer from "./components/Footer";
import { FaRobot, FaTimes } from "react-icons/fa";

const PageWrapper = ({ children }) => (
  <div className="p-6 mx-auto max-w-[95%] md:max-w-[85%] lg:max-w-[70%]">
    {children}
  </div>
);

const MainContent = () => {
  const [recommendations, setRecommendations] = useState("");
  const [loading, setLoading] = useState(false);
  const [showFarmBot, setShowFarmBot] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  const toggleFarmBot = () => setShowFarmBot(prev => !prev);

  return (
    <>
      {/* Main Routing */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/crop"
            element={
              <PageWrapper>
                <CropForm
                  setRecommendations={setRecommendations}
                  setLoading={setLoading}
                />
                {loading ? (
                  <Loader />
                ) : (
                  recommendations && (
                    <div className="mt-6">
                      <CropRecommendations recommendations={recommendations} />
                    </div>
                  )
                )}
              </PageWrapper>
            }
          />
          <Route path="/weather" element={<PageWrapper><Weather /></PageWrapper>} />
          <Route path="/marketprice" element={<PageWrapper><MarketPrice /></PageWrapper>} />
          <Route path="/cropstogrow" element={<PageWrapper><CropList /></PageWrapper>} />
          <Route path="/cropsdisease" element={<PageWrapper><DiseasePredictor /></PageWrapper>} />
          <Route path="/farmbot" element={<PageWrapper><FarmBot /></PageWrapper>} />
        </Routes>
      </main>

      {/* ✅ Only show these on Home page */}
      {isHomePage && (
        <>
          <div className="bg-[#f9fafb] text-black py-10 px-4 ">
            <Feature />
          </div>
          <div className="bg-[#f9fafb] text-black py-10 px-4">
            <Reviews />
          </div>
          <div className="bg-green-800 w-full text-black py-10 px-4">
            <Mission />
          </div>

          <div>

            <button
              onClick={toggleFarmBot}
              aria-label={showFarmBot ? "Close FarmBot" : "Chat with FarmBot"}
              title={showFarmBot ? "Close FarmBot" : "Chat with FarmBot"}
              className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-white shadow-xl transition hover:bg-green-700"
            >
              {showFarmBot ? <FaTimes className="text-2xl" /> : <FaRobot className="text-3xl" />}
            </button>

            {showFarmBot && (
              <div className="fixed bottom-28 right-6 z-50 w-[calc(100vw-3rem)] sm:w-[400px] h-[500px] max-h-[70vh] bg-white text-black rounded-2xl shadow-xl overflow-hidden">
                <div className="flex justify-between items-center bg-green-700 text-white px-4 py-2 rounded-t-2xl">
                  <h2 className="text-[15px] font-semibold">FarmBot Assistant</h2>
                  <button onClick={toggleFarmBot} className="text-2xl">✖</button>
                </div>
                <div className="h-full overflow-y-auto p-4">
                  <FarmBot />
                </div>
              </div>
            )}
          </div>

          <footer className="bg-green-900 w-full text-black py-10 px-4">
            <Footer />
          </footer>
        </>
      )}
    </>
  );
};

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, []);

  const toggleMenu = () => setMenuOpen(prev => !prev);

  return (
    <Router>
      <div className="min-h-screen flex flex-col text-white">
        {/* Navbar stays global */}
        <Navbar toggleMenu={toggleMenu} menuOpen={menuOpen} />

        {/* Main logic inside MainContent */}
        <MainContent />
      </div>
    </Router>
  );
};

export default App;
