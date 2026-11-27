import React from 'react';
import './navbar.css'
export default function Navbar(){
return(
    <nav className="navbar">
    <div className="logo">My App</div>
    <ul className="nav-links">
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
    </ul>
    <button className= "login-btn">Login</button>
    </nav>
)
}