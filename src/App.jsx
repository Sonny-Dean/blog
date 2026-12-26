import "./App.css";
import { Routes, Route } from "react-router";
import { useState } from "react";
import Home from "./pages/Home.jsx";
import Topbar from "./components/Topbar/Topbar";
import Post from "./pages/Post";
import About from "./pages/About/About.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop.jsx";


function App() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  return (
    <div className="app">
      <ScrollToTop />
      <Topbar darkMode={darkMode} setDarkMode={setDarkMode}/> {/* TEMPORARY PROP DRILLING */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts/:slug" element={<Post />} />
        {/* ":slug" is a placeholder that matches any post name, and it's what useParams() reads. */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
