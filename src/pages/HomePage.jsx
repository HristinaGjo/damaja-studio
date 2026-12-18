import React, { useEffect, useRef } from "react";
import "../styles/homePage.css";
import Gallery from "../components/Gallery";
import About from "../components/About";
import Workshops from "../components/Workshops";
import Clients from "../components/Clients";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import { useLocation } from "react-router-dom";


const HomePage = ({ setIsHovered, setScrollToAbout, setScrollToContact, setScrollToHome, setScrollToWorkshops }) => {

  const aboutRef = useRef(null);
  const workshopsRef = useRef(null);
  const contactRef = useRef(null);
  const homeRef = useRef(null);
  const location = useLocation();

  // Coming from Impressum/Privacy via the nav: scroll to the requested section
  useEffect(() => {
    const target = location.state && location.state.scrollTo;
    const refs = { home: homeRef, about: aboutRef, workshops: workshopsRef, contact: contactRef };
    if (target && refs[target] && refs[target].current) {
      setTimeout(() => refs[target].current.scrollIntoView({ behavior: "smooth" }), 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  useEffect (() => {

    setScrollToHome (() => () => {
      if (homeRef.current) homeRef.current.scrollIntoView ({behavior:'smooth'});
    });

    setScrollToAbout  (() => () => {
      if (aboutRef.current) aboutRef.current.scrollIntoView ({behavior:'smooth'});
    });

    setScrollToWorkshops  (() => () => {
      if (workshopsRef.current) workshopsRef.current.scrollIntoView ({behavior:'smooth'});
    });

    setScrollToContact  (() => () => {
      if (contactRef.current) contactRef.current.scrollIntoView ({behavior:'smooth'});
    });

  }, [setScrollToHome, setScrollToAbout, setScrollToWorkshops, setScrollToContact]);

  return (
    <>

    <div ref={homeRef}  >
      <Gallery setIsHovered={setIsHovered} />
    </div> 
    <div ref={aboutRef} >
      <About />
    </div> 
      <Clients />
    <div ref={workshopsRef}  >
      <Workshops />
    </div>
    
    <div ref={contactRef}  >
      <Footer />
    </div>
    </>
  );
};

export default HomePage;
