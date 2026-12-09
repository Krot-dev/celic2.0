import React from 'react';
import LegalPage, { LegalSection, Placeholder } from '../components/LegalPage';

// Offenlegung gemäß § 5 ECG, § 14 UGB, § 63 GewO und § 25 MedienG.
// Alle <Placeholder>-Stellen müssen vor dem Livegang mit den echten Firmendaten
// (siehe Firmenbuchauszug, UID-Bescheid, Gewerbeschein) ersetzt werden.

const Row = ({ label, children }) => (
  <div className="grid grid-cols-1 sm:grid-cols-[14rem_1fr] gap-x-6 gap-y-1 py-3 border-b border-border last:border-none">
    <dt className="font-bold text-foreground">{label}</dt>
    <dd>{children}</dd>
  </div>
);

const ImpressumPage = () => (
  <LegalPage title="Impressum">
    <LegalSection title="Angaben zum Unternehmen">
      <dl>
        <Row label="Firma">Schlosserei Celic GmbH</Row>
        <Row label="Rechtsform">Gesellschaft mit beschränkter Haftung</Row>
        <Row label="Firmensitz">
          Adelheid-Popp-Gasse 16/1c
          <br />
          1220 Wien, Österreich
        </Row>
        <Row label="Weiterer Standort">
          Bahnstraße 4
          <br />
          2283 Obersiebenbrunn, Österreich
        </Row>
        <Row label="Geschäftsführer">Danijel Čelić</Row>
        <Row label="Unternehmensgegenstand">Schlosserei, Metallbau und Sicherheitstechnik</Row>
        <Row label="Firmenbuchnummer">
          <Placeholder>FN-Nummer</Placeholder>
        </Row>
        <Row label="Firmenbuchgericht">
          <Placeholder>Firmenbuchgericht</Placeholder>
        </Row>
        <Row label="UID-Nummer">
          <Placeholder>ATU-Nummer</Placeholder>
        </Row>
      </dl>
    </LegalSection>

    <LegalSection title="Kontakt">
      <dl>
        <Row label="Telefon">
          <a href="tel:+436603022555" className="text-primary font-bold hover:underline">
            +43 660 3022555
          </a>
        </Row>
        <Row label="E-Mail">
          <a href="mailto:schlosserei@celic.at" className="text-primary font-bold hover:underline break-all">
            schlosserei@celic.at
          </a>
        </Row>
      </dl>
    </LegalSection>

    <LegalSection title="Gewerberechtliche Angaben">
      <dl>
        <Row label="Gewerbe">
          <Placeholder>Gewerbewortlaut laut Gewerbeschein</Placeholder>
        </Row>
        <Row label="Gewerbebehörde">
          <Placeholder>zuständige Gewerbebehörde</Placeholder>
        </Row>
        <Row label="Kammerzugehörigkeit">
          <Placeholder>Wirtschaftskammer / Landesinnung</Placeholder>
        </Row>
        <Row label="Berufsrecht">
          Gewerbeordnung (GewO), abrufbar unter{' '}
          <a
            href="https://www.ris.bka.gv.at"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-bold hover:underline"
          >
            www.ris.bka.gv.at
          </a>
        </Row>
      </dl>
    </LegalSection>

    <LegalSection title="Offenlegung gemäß § 25 Mediengesetz">
      <p>
        Medieninhaber und Herausgeber: Schlosserei Celic GmbH, Adelheid-Popp-Gasse 16/1c, 1220 Wien.
      </p>
      <p>
        Grundlegende Richtung: Information über das Unternehmen und seine Leistungen in den Bereichen
        Schlosserei, Metallbau und Sicherheitstechnik.
      </p>
    </LegalSection>

    <LegalSection title="Bildnachweis">
      <p>
        Team- und Firmenfotos: Schlosserei Celic GmbH. Symbolbilder auf der Seite „Dienstleistungen“:
        Unsplash (unsplash.com).
      </p>
    </LegalSection>
  </LegalPage>
);

export default ImpressumPage;
