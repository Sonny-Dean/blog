import "./App.css";
import { Routes, Route } from "react-router";
import Home from "./pages/Home.jsx";
import Topbar from "./components/Topbar/Topbar";
import Post from "./pages/Post";
import About from "./pages/About";


function App() {
  return (
    <>
      <Topbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts/:slug" element={<Post />} />
        // ":slug" is a placeholder that matches any post name, and it's what useParams() reads.
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}

export default App;
