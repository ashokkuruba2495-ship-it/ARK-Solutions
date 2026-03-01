import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar(){
  return (
    <>
    <nav className="navbar">
      <h2 className="logo">ARK Solutions</h2>
      <ul className="nav-links">
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
    </>
  );
};

export default Navbar;