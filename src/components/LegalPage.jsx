import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "./Footer";
import "../styles/legal.css";

// Shared layout for Impressum and Privacy: label in the left third,
// text in the right two-thirds (same grid as About and Workshops).
const LegalPage = ({ label, docTitle, children }) => {
    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        const previous = document.title;
        document.title = `${docTitle} — Damaja Studio`;
        return () => { document.title = previous; };
    }, [docTitle]);

    return (
        <>
            <main className="legal-ctn">
                <div className="legal-left">
                    <Link to="/" className="legal-back">&larr; back</Link>
                    <p className="legal-label">{label}</p>
                </div>
                <div className="legal-body">{children}</div>
            </main>
            <Footer />
        </>
    );
};

export default LegalPage;
