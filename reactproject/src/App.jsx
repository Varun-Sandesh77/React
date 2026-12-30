import { Routes, Route, Link } from "react-router-dom";
import Home from "./assets/components/home";
import About from "./assets/components/about";
import Contact from "./assets/components/contact";
import Login from "./assets/components/login";
import Register from "./assets/components/register";

function App() {
  return (
    <div>

      <nav className="navbar navbar-dark bg-primary px-4">
        <h3 className="text-white">My Website</h3>

        <div>
          <Link to="/" className="btn btn-light me-2">Home</Link>
          <Link to="/about" className="btn btn-light me-2">About</Link>
          <Link to="/contact" className="btn btn-light me-2">Contact</Link>
          <Link to="/login" className="btn btn-light me-2">Login</Link>
          <Link to="/register" className="btn btn-light">Register</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

    </div>
  );
}

export default App;

