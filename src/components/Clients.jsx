import React from "react";
import "../styles/clients.css"

import adidas from "../assets/adidas-logo.svg"
import iD from "../assets/id.svg"
import sessun from "../assets/sessun-logo.svg"
import vice from "../assets/logos/vice.webp"
import circular from "../assets/logos/circular-berlin.webp"
import dawn from "../assets/logos/dawn-denim.webp"
import ivy from "../assets/logos/ivy-oak.webp"
import olivia from "../assets/logos/olivia.webp"
import peek from "../assets/logos/peek.webp"
import tommy from "../assets/logos/tommy.webp"
import vee from "../assets/logos/vee.webp"
import gant from "../assets/logos/gant.webp"

// One list for desktop and mobile. To add a brand: import its logo
// (SVG or transparent PNG/WebP, trimmed to the edges) and add a line.
// `h` is the logo height in px, tuned by eye so all logos look equally
// heavy — wide logos get a smaller height, compact ones a larger one.
const logos = [
    { src: adidas,   name: "adidas",                h: 74 },
    { src: ivy,      name: "Ivy Oak",               h: 24 },
    { src: circular, name: "Circular Berlin",       h: 38 },
    { src: dawn,     name: "DAWN Denim",            h: 34 },
    { src: iD,       name: "i-D",                   h: 52, rotate: true },
    { src: sessun,   name: "Sessùn",                h: 30 },
    { src: peek,     name: "Peek & Cloppenburg",    h: 25 },
    { src: olivia,   name: "Olivia Steele",         h: 21 },
    { src: tommy,    name: "Tommy Hilfiger",        h: 17 },
    { src: vice,     name: "VICE",                  h: 34 },
    { src: vee,      name: "VeeCollective Berlin",  h: 36 },
    { src: gant,     name: "GANT",                  h: 22 },
];

const Clients = () => {
    return (
        <section className="clients-wrapper" aria-labelledby="collaborations-title">
            <div className="clients-title">
                <p id="collaborations-title">COLLABORATIONS</p>
            </div>
            <ul className="logo-grid">
                {logos.map((logo) => (
                    <li className="logo-cell" key={logo.name}>
                        <img
                            className={`logo-img${logo.rotate ? " logo-rotate" : ""}`}
                            src={logo.src}
                            alt={logo.name}
                            style={{ "--h": `${logo.h}px` }}
                            loading="lazy"
                        />
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Clients;
