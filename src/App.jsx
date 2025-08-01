// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Header from './components/Header';
import Overview from './components/Overview'; 
import AboutUs from './pages/AboutUs';
import Footer from './components/Footer';
import Home from './pages/Home';
import CouncilAndDetails from './pages/Council&Details'; // Assuming this is the correct import path
import Blog from './pages/Blog';
import Enroll from './pages/Enroll';
import Contact from './pages/Contact';


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <Home>
              <Header />
              <div style={{ padding: '20px', textAlign: 'center' }}>
                <h1>Welcome to Navgurukul Sarjapur Campus</h1>
                <p>Explore our projects, hackathons, and vibrant campus life.</p>
              </div>
              <Home/>

             
            </Home>
          }
        />
        <Route path="/about" element={<>
        <AboutUs />
        </>} />
        
        <Route path="/council&details" element={<>
        <CouncilAndDetails />
        </>} />
        <Route path="/blogs" element={
          <>
          <Blog />
          </>
        } />
        <Route path="/enroll" element={<>
        <Enroll />
        </>} />
        <Route path="/contact" element={<>
        <Contact />
        </>} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
