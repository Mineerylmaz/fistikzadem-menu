import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Home from "../src/components/Home";
import Menu from "./components/Menu";
import "./App.css";

function App() {
  const [currentView, setCurrentView] = useState("splash");

  useEffect(() => {
    if (currentView === "splash") {
      const timer = setTimeout(() => setCurrentView("home"), 2500);
      return () => clearTimeout(timer);
    }
  }, [currentView]);

  return (
    <div className="app-container">
      {currentView === "splash" ? (
        <div className="splash-screen">
          <motion.div layoutId="brand-logo" className="logo-mark">
            <div className="logo-circle">
              <div className="logo-large">FISTIKZADEM</div>
              <div className="logo-subtitle">Künefe-Katmer-Baklava</div>
            </div>
          </motion.div>

          <motion.p
            className="splash-tagline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
          >
            En Tatlı Anlar...
          </motion.p>
        </div>
      ) : (
        <>
          <nav className="navbar">
            <motion.div layoutId="brand-logo" className="logo-small-wrap">
              <div className="logo-small">FISTIKZADEM</div>
            </motion.div>
          </nav>

          {currentView === "home" && (
            <Home onMenuClick={() => setCurrentView("menu")} />
          )}

          {currentView === "menu" && (
            <Menu onCategorySelect={(category) => console.log("Seçilen kategori:", category)} />
          )}
        </>
      )}
    </div>
  );
}

export default App;