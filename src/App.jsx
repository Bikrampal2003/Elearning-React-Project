import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavigationBar from "./components/Navbar";
import Login from "./components/Login";
import Register from "./components/Register";
import Profile from "./components/Profile";
import Courses from "./components/Courses";
import Blogs from "./components/Blogs";
import Ebooks from "./components/Ebooks";
import Home from "./components/Home";
import Footer from "./components/Footer"; // <-- Added
import CourseDetails from "./components/CourseDetails";
import Payment from "./components/Payment";
import CoursePlayer from "./components/CoursePlayer";
import EbookDetails from "./components/EbookDetails";
import BlogDetails from "./components/BlogDetails";
import "./App.css";
import Contact from "./components/Contact";
import WorkWithUs from "./components/WorkWithUs";
import Videos from "./components/Videos";
import Terms from "./components/Terms";
import Privacy from "./components/Privacy";
import Refund from "./components/Refund";

export default function App() {
  const [user, setUser] = useState(null);

  // Load logged in user from localStorage on start
  useEffect(() => {
    const saved = localStorage.getItem("loggedInUser");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  // Called by Login/Register/Profile after successful action
  const handleAuth = (userData) => {
    localStorage.setItem("loggedInUser", JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
  };

  return (
    <Router>
      <NavigationBar user={user} onLogout={handleLogout} />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Other pages */}
        <Route path="/courses" element={<Courses />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/ebooks" element={<Ebooks />} />
        <Route path="/login" element={<Login onAuth={handleAuth} />} />
        <Route path="/register" element={<Register onAuth={handleAuth} />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/courses/:id/player" element={<CoursePlayer />} />
        <Route path="/payment/:id" element={<Payment />} />
        <Route path="/ebooks/:id" element={<EbookDetails />} />
        <Route path="/blogs/:id" element={<BlogDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/work-with-us" element={<WorkWithUs />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/refund" element={<Refund />} />

        <Route
          path="/profile"
          element={<Profile user={user} onAuth={handleAuth} />}
        />
      </Routes>

      {/* Footer will appear on all pages */}
      <Footer />
    </Router>
  );
}
