import "./App.css";
import { Routes, Route } from "react-router";
import Home from "./pages/Home.jsx";
import Topbar from "./components/Topbar/Topbar";
import Post from "./pages/Post";
import About from "./pages/About/About.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer";


function App() {
  return (
    <div className="app">
      <Topbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts/:slug" element={<Post />} />
        // ":slug" is a placeholder that matches any post name, and it's what useParams() reads.
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
