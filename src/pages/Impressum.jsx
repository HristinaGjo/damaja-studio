import React from "react";
import LegalPage from "../components/LegalPage";

const Impressum = () => (
    <LegalPage label="IMPRESSUM" docTitle="Impressum">
        <h1>Impressum</h1>

        <p>D A M A J A</p>
        <p>by</p>

        <p>
            Stefanija Pejchinovska<br />
            LASLO<br />
            Harzer Str. 25<br />
            12059 Berlin<br />
            Deutschland
        </p>

        <p>
            E-Mail: <a href="mailto:damajahandmade@gmail.com">damajahandmade@gmail.com</a>
        </p>

        <p>USt ID: DE312745703</p>

        <p>
            Wir sind zur Teilnahme an einem Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle weder verpflichtet noch bereit.
        </p>
    </LegalPage>
);

export default Impressum;
