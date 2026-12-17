import React, {useEffect} from "react";
import "../styles/about.css"
import aboutStudio from "../assets/about-studio.webp"
import aboutWorkshop from "../assets/about-workshop.webp"
import studio01 from "../assets/studio-01.webp"
import studio02 from "../assets/studio-02.webp"

import { Link } from "react-router-dom";
import Clients from "./Clients";
import { LazyLoadImage } from "react-lazy-load-image-component";


const About = () => {

    // Preload critical images on initial load
    useEffect(() => {
        const preloadImages = [
            aboutStudio,
            aboutWorkshop,
        ];

        preloadImages.forEach((src) => {
            const link = document.createElement("link");
            link.rel = "preload";
            link.as = "image";
            link.href = src;  // This will now correctly refer to the imported images
            document.head.appendChild(link);
        });
    }, []);


    return ( 
        <>
        <div className="about-ctn">
            <div className="about-text">
                <div className="about-left-ctn">
                    <div className="title">
                        <p>ABOUT</p>
                    </div>
                    {/*<div className="contact-section">
                            <p>Contact</p>
                        <div className="button-contact">
                            <p>info@damaja-studio.com</p>
                        </div>
                    </div>*/}
                    {/*<div className="links">
                        <Link to="/"><p>INSTAGRAM</p></Link>
                        <Link to="/"><p>YOUTUBE</p></Link>
                    </div>*/}
                </div>
                <div className="about-right-ctn">
                <div className="text-ctn">
                    <p>
                    Stefanija Pejchinovska, who works behind the name Damaja,
                    is a Berlin-based designer and hand embroidery artist.
                    With a diploma in architecture and inherited passion for textile arts,
                    her work explores current social and cultural topics,
                    through a blend of traditional craftsmanship with modern aesthetics and conscientious attention to detail.
                    </p>
                    </div>
          
                    <div className="info-ctn">

                           {/* <div className="contact-about">
                                <p>contact for collab requests & info</p>
                                <p>info@damaja-studio.com</p>
                            </div> */}
                            {/*<div className="clients-info">
                                <p>Damaja's clients &darr;</p>
                            </div>*/}
                            {/*<div className="damaja-img-01">
                                <LazyLoadImage src={studio01} />
                            </div>*/}
                            
                            {/*<div className="damaja-img">
                                <LazyLoadImage src={studio02} />
                            </div>*/}

                            <div className="about-photos about-photos--single">
                                {/* B&W studio photo hidden for now — remove the comment to bring it back
                                <div className="about-photo about-photo-landscape">
                                    <LazyLoadImage src={aboutStudio} alt="Stefanija Pejchinovska embroidering at her studio table" />
                                </div>
                                */}
                                <div className="about-photo about-photo-portrait">
                                    <LazyLoadImage src={aboutWorkshop} alt="Stefanija Pejchinovska working on a large textile piece" />
                                </div>
                            </div>
                        </div>
                     
                    
                </div>
            </div>


        </div>
        </>
     );
}
 
export default About;