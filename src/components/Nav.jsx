import React, { useState, useEffect } from "react";
import "../styles/nav.css";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Nav = ({ isHovered, scrollToAbout, scrollToContact, scrollToHome, scrollToWorkshops }) => {
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const location = useLocation();
    const navigate = useNavigate();

    // On the home page scroll directly; on other pages (Impressum, Privacy)
    // go home first and let the home page scroll to the section.
    const go = (section, scrollFn) => () => {
        if (location.pathname === "/") {
            scrollFn && scrollFn();
        } else {
            navigate("/", { state: { scrollTo: section } });
        }
    };

    // Handle scroll to show/hide navbar
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > lastScrollY && window.scrollY > 50) {
                setIsVisible(false); // Hide on scroll down
            } else {
                setIsVisible(true); // Show on scroll up
            }
            setLastScrollY(window.scrollY);
        };

        window.addEventListener("scroll", handleScroll);
        
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    return (
        <div className={`nav-ctn ${isHovered ? 'hovered' : ''} ${isVisible ? 'visible' : 'hidden'}`}>
            <div className="nav-content">
                <div className="nav-links">
                    <div className="left-ctn">
                        <a onClick={go("home", scrollToHome)}>Damaja</a>
                    </div>
                    <div className="right-ctn">
                        <a onClick={go("about", scrollToAbout)}>About</a>
                        <a onClick={go("workshops", scrollToWorkshops)}>Workshops</a>
                        <a onClick={go("contact", scrollToContact)}>Contact</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Nav;
 



/*  

                <div className="social-links">
                    <Link to="/">shop</Link>
                    <Link to="/">Instagram</Link>
                </div>


import React from "react";
import "../styles/nav.css"
import { Link } from "react-router-dom";



const Nav = () => {
    return ( 
        <>
        <div className="nav-ctn">
            <Link to="/"><h4>DAMAJA STUDIO</h4></Link>
            <div className="right-ctn">
                <Link to="/">About</Link>
                <Link to="/">Workshops</Link>
            </div>
        </div>
        </>
     );
}
 
export default Nav;

*/

