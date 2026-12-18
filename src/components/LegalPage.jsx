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
        <div className="legal-page">
            <main className="legal-ctn">
                <div className="legal-left">
                    <Link to="/" className="legal-back" aria-label="Back to home">&larr;</Link>
                    <h1 className="legal-label">{label}</h1>
                </div>
                <div className="legal-body">{children}</div>
            </main>
            <Footer />
        </div>
    );
};

export default LegalPage;
