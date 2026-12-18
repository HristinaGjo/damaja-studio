import React, { useState, useEffect } from "react";
import "../styles/workshops.css"
import { Link } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";


import workshopVideo01 from "../assets/video-1.mp4"
import workshopVideo02 from "../assets/video-2.mp4"
import workshopVideo03 from "../assets/video-3.mp4"


import caretakers01 from "../assets/caretakers-01.webp"
import caretakers02 from "../assets/caretakers-02.webp"
import caretakers03 from "../assets/caretakers-03.webp"

import img01 from "../assets/img01.webp"
import img03 from "../assets/img03.webp"
import img02 from "../assets/img02.webp"

import img04 from "../assets/img04.webp"
import img05 from "../assets/img05.webp"
import img06 from "../assets/img06.webp"

import img07 from "../assets/img07.webp"
import img08 from "../assets/img08.webp"
import img09 from "../assets/img09.webp"

const Workshops = () => {


    const[isOpen, setIsOpen] = useState(false);

    const toggleDropdown = () => {
        setIsOpen(prevState => !prevState)
    }


    useEffect(() => {
        if (isOpen) {
            const preloadImages = [img07, img06, img01];

            preloadImages.forEach((src) => {
                const link = document.createElement("link");
                link.rel = "preload";
                link.as = "image";
                link.href = src;
                document.head.appendChild(link);
            });
        }
    }, [isOpen]);


    return ( 
        <>
        <div className="workshops-wrapper">
            <div className="workshops-content-ctn">
                <div className="workshops-left-ctn">
                    <div className="title">
                        <p>WORKSHOPS</p>
                    </div>
                    {/*<div className="contact-section">
                            <p>Workshops inquiries</p>
                        <div className="button-contact">
                            <p>workshops@damaja-studio.com</p>
                        </div>
                    </div>*/}
                   
                </div>
                <div className="workshops-right-ctn">
                    <p>
                    Since 2017, teaching workshops is a significant part of Damaja’s practice. 
                   
                    From private workshops to embroidery events for product launch campaigns for companies and brands, 
                    she has introduced embroidery and upcyling techniques to thousands of people. 
                    With a main goal to help the participants to reconnect with the feeling of working with their hands, Damaja offers:
                    </p>

                    {/*<div className="video-ctn">
                        <video autoPlay loop muted playsInline>
                            <source src={workshopVideo01}/>   
                        </video>
                        <video autoPlay loop muted playsInline>
                            <source src={workshopVideo02}/>   
                        </video>
                        <video autoPlay loop muted playsInline>
                            <source src={workshopVideo03}/>   
                        </video>
                    </div> */}

                    <ul className="offer-list">
                        <li>upcycling / hand embroidery workshops for groups of up to 15 people</li>
                        <li>mindful connection between the mind and the body with engaged presence and distance from computer screens</li>
                        <li>team building events: contributing to the well-being of people in a workspace where they can communicate through a common task</li>
                        <li>an interactive event for your product campaign / charity / fundraiser</li>
                        <li>creative influencers/ brand ambassadors’ environment for producing content</li>
                        <li>basics in hand embroidery and upcycling using your product or independently sourced materials</li>
                        <li>live hand embroidery customisation for your product launch / during holiday season</li>
                    </ul>

                   <div className="video-ctn">
                        <video autoPlay loop muted playsInline>
                            <source src={workshopVideo01}/>   
                        </video>
                        <video autoPlay loop muted playsInline>
                            <source src={workshopVideo02}/>   
                        </video>
                        <video autoPlay loop muted playsInline>
                            <source src={workshopVideo03}/>   
                        </video>
                    </div> 

                    <div className="past-events">
                            {/*<p>Past events:</p>*/}
                            <div><p>Past events 2026</p></div>
                            <ul className="offer-list">
                                <li>Cyprien Gaillard @ Osservatorio Fondazione Prada, hand embroideries for TUTTI ZITTI, 2026</li>
                                <li>CARETAKERS @ Maj van der Linden, reworked textiles workshop, 2026</li>
                                <li>Gant @ BMW Munich Tennis Open, 2 weeks of live hand embroidery customisation, 2026</li>
                                <li>Heba Yamin @ King Abdulaziz Center for World Culture in Dhahran, central hand embroidered piece on her commission for the 7th Inthra Art Prize, 2026</li>
                            </ul>

                            {/* Same 3-column row and 9:16 size as the videos above */}
                            <div className="video-ctn past-events-imgs">
                                <LazyLoadImage src={caretakers01} alt="CARETAKERS reworked textiles workshop table set up at Maj van der Linden" />
                                <LazyLoadImage src={caretakers03} alt="Participants working on hand embroidery at the CARETAKERS workshop" />
                                <LazyLoadImage src={caretakers02} alt="Participants embroidering at the CARETAKERS workshop, Maj van der Linden" />
                            </div>

                            <div><p>Past events 2025</p></div>
                            <ul className="offer-list">
                                <li>Cyprien Gaillard @ Art Basel, hand embroideries for Life in the Cracks, 2025</li>
                                <li>Cyprien Gaillard @ Sprüth Magers, hand embroideries for Retinal Rivalry, 2025</li>
                                <li>Hermès, live hand embroidery customisation and workshop, Christmas activation @ Hermès Kudamm, 2025</li>
                                <li>In-house team building, corporate hand embroidery workshop @ Qonto, 2025</li>
                                <li>The Slow Label, live hand embroidery customisation and workshop, 2025</li>
                                <li>New Standard Studio x A Gain Guide, hand embroidery repairs @ Happa, 2025</li>
                                <li>DAWN, live hand embroidery @ The Berlin Denim experience, 2025</li>
                                <li>Circular Berlin, Hand embroidery workshops @ The Berlin Denim experience, 2025</li>
                                <li>H&M pre-loved, Hand embroidery upcycling workshop @ Berlin Mitte Garden store, 2025</li>
                                <li>Adidas, Firebird live embroidery customisation @ Adidas Flagship Store, 2025 </li>
                                <li>Adsquare, live embroidery customisation @ Adsquare Connect conference, 2025</li>
                            </ul>

                           {/* <div><p>Past events 2024</p></div>
                            <ul className="offer-list">
                                <li>Adidas x Bayern Munich, 3rd Kit Jersey Launch, live customisation, 2024</li>
                                <li>CFS by Peek & Cloppenburg, upcycling workshop, 2024</li>
                                <li>DAWN, live customisation @ SEEK Trade Show, 2024</li>
                            </ul>*/}

                            <div><p>Past events 2020 - 2024</p></div>
                            <ul className="offer-list">
                                <li>Adidas x Bayern Munich, 3rd Kit Jersey Launch, live customisation, 2024</li>
                                <li>CFS by Peek & Cloppenburg, upcycling workshop, 2024</li>
                                <li>DAWN, live customisation @ SEEK Trade Show, 2024</li>
                                <li>Adidas, upcycling workshop @ Adidas GreenLab, 2023</li>
                                <li>Neukölln Nachhaltig Fest, hand embroidery workshop, 2023 </li>
                                <li>i-D x Tommy Hilfiger Shawn Mendes: Classics Reborn Berlin, 3-day upcycling workshop, 2023</li>
                                <li>DAWN, live customisation, 2022</li>
                                <li>Sessún, upcycling workshop, 2022</li>
                                <li>TheLoopLook hand embroidery team session @ Bosch.IO Campus, 2022</li>
                                <li>Circular Berlin, TheLoopLook launch, hand embroidery workshop, 2022</li>
                                <li>Adidas, brand ambassadors upcycling workshop @ Adidas GreenLab, 2022</li>
                                <li>Adidas, HALO activation upcycling workshop @ Adidas GreenLab, 2022</li>
                                <li>Olivia Steele x Vee Collective, live customisation, 2021</li>
                                <li>Ivy & Oak, live customisation, 2020</li>
                            </ul>
                        </div>

                        <div className="button-ctn">
                            <div className="toggle-workshops" onClick={toggleDropdown} style={{cursor:'pointer'}}>
                                <p>{isOpen ? 'less impressions' : 'more impressions'}</p>
                            </div>
                            <div className="toggle-workshops-mobile" onClick={toggleDropdown} style={{cursor:'pointer'}}>
                                <p>{isOpen ? 'less impressions' : 'more impressions'}</p>
                            </div>
                            <Link to="mailto:workshops@damaja-studio.com" target="_blank" rel="noreferrer">
                            <div className="contact-button">
                            
                                <p>contact</p>
                            
                            </div>
                            </Link>
                           
                        </div>
                    </div>
                </div>

            {isOpen && (
                <div className="additional-content">
                    <div className="additional-left-ctn"></div>

                    <div className="additional-right-ctn">
                        <div className="gallery-workshops">
                            <div className="row-info">
                                <p>Adidas x Bayern Munich, 3rd Kit Jersey Launch, live customisation, 2024</p>
                            <div className="second-row-imgs">
                                <div className="img-ctn-workshops">
                                    <LazyLoadImage src={img07} />
                                </div>
                                <div className="img-ctn-workshops">
                                    <LazyLoadImage src={img08} />
                                </div>
                                <div className="img-ctn-workshops">
                                    <LazyLoadImage src={img09} />
                                </div>
                            </div>
                        </div>

                        <div className="row-info">
                            <p>i-D x Tommy Hilfiger Shawn Mendes: Classics Reborn Berlin, 3-day upcycling workshop, 2023</p>
                            <div className="second-row-imgs">
                                <div className="img-ctn-workshops">
                                    <LazyLoadImage src={img06} />
                                </div>
                                <div className="img-ctn-workshops">
                                    <LazyLoadImage src={img04} />
                                </div>
                                <div className="img-ctn-workshops">
                                    <LazyLoadImage src={img05} />
                                </div>
                            </div>
                        </div>

                        <div className="row-info">
                            <p>Adidas, brand ambassadors upcycling workshop @ Adidas GreenLab, 2022</p>
                            {/*<p>photo credits: Michael Romacker </p> */}
                        <div className="first-row-imgs">
                            <div className="img-ctn-workshops">
                                <LazyLoadImage src={img01} />
                            </div>
                            <div className="img-ctn-workshops">
                             <LazyLoadImage src={img03} />
                            </div>
                            <div className="img-ctn-workshops">
                                <LazyLoadImage src={img02} />
                            </div>
                        </div>

                        </div>


                    <div className="photo-credits">
                        <p>Photo credits in order of showing:&nbsp;
                            <Link to="https://www.instagram.com/julialeegoodwin?igsh=MXBhcWVzeWozZ2FtMA%3D%3D" target="_blank" rel="noreferrer">
                                Julia Lee Goodwin,&nbsp;
                            </Link>
                            <Link to="https://www.instagram.com/style.withasmile/?hl=en" target="_blank" rel="noreferrer">
                                Noa Ben-Moshe,&nbsp;
                            </Link>
                            <Link to="https://www.instagram.com/julialeegoodwin?igsh=MXBhcWVzeWozZ2FtMA%3D%3D" target="_blank" rel="noreferrer">
                                Michael Romacker.
                            </Link>

                        </p>
                    </div> 


                    </div>
                     
                    </div>
                </div>
            )}

        </div>
        </>
     );
}
 
export default Workshops;

        