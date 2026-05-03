import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

/* --- Components --- */
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import AIAssistant from './components/AIAssistant.jsx';

/* --- Pages --- */
import Home from './pages/Home.jsx';
import Process from './pages/Process.jsx';
import Resources from './pages/Resources.jsx';
import FAQ from './pages/FAQ.jsx';
import Updates from './pages/Updates.jsx';

/* --- Styles --- */
import './App.css';
import './pages.css';

/**
 * Main Application Component
 * Handles routing, global layout, and background decoration elements.
 */
function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Sophisticated Background Layer */}
        <div className="app-bg"></div>

        {/* Persistent Navigation Bar */}
        <Navbar />

        {/* Main Content Area - Injects different pages based on route */}
        <div className="content-wrap">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/process" element={<Process />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/updates" element={<Updates />} />
            <Route path="/faq" element={<FAQ />} />
          </Routes>
        </div>

        {/* Persistent Footer */}
        <Footer />
        
        {/* Floating AI Assistant Fab & Chat Window */}
        <AIAssistant />
      </div>
    </Router>
  );
}

export default App;

