import React from "react";
import { useState } from "react";
import './navbar.css';

export function Navbar() {
    const width = window.innerWidth;
    const [expandMenu, setexpandMenu] = useState(false);
    const breakpoint = 720;
    console.log(width);
    if (width >= 720) {
        return(
            <div>
                <nav className="navbar">
                    <img src="src\assets\Binary Logo.png" alt="logo" className="navbar-logo"></img>
                    {/* <h1 className="title"> Binary Notes</h1> */}
                    {/* <label>Search your notes: </label>
                    <input type="search" className="input"></input> */}
                        <div className="navbar-links">
                        <p className="link">Binary Notes</p>
                        <p className="link">Discover</p>
                        <p className="link">Notes</p>
                        <p className="link">Chat</p>
                        <p className="link">Binary Docs</p>
                        <p className="link">Downloads</p>
                        <p className="link"> Contact</p>
                    </div>
                </nav>
            </div>
        );
    }
    else {
        return(
            <div>
                <nav className="navbar">
                    <div className="title-logo">
                        <img src="src\assets\Binary Logo.png" alt="logo" className="navbar-logo"></img>
                        <p className="title-name">Binary Notes</p>
                    </div>
                    
                    {/* <h1 className="title"> Binary Notes</h1> */}
                    {/* <label>Search your notes: </label>
                    <input type="search" className="input"></input> */}
                        <div className="navbar-links">
                        <p className="link" onClick={setexpandMenu}> ||| </p>
                    </div>
                </nav>
            </div>
        );
    }
}

export default Navbar;