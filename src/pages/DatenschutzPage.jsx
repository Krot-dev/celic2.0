import React from 'react';
import LegalPage, { LegalSection, Placeholder } from '../components/LegalPage';

// Beschreibt die Datenverarbeitungen, die diese Website technisch tatsächlich durchführt
// (Stand des Codes: public/index.html, api/contact.js, Komponenten).
// Wird ein Dienst hinzugefügt oder entfernt, muss dieser Text angepasst werden.
// Vor dem Livegang: <Placeholder>-Stellen ausfüllen und rechtlich prüfen lassen.

const P = ({ children }) => <p>{children}</p>;

const ExtLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary font-bold hover:underline break-words">
    {children}
  </a>
);

const DatenschutzPage = () => (
  <LegalPage title="Datenschutzerklärung">
    <LegalSection title="1. Verantwortlicher">
      <P>
        Schlosserei Celic GmbH
        <br />
        Adelheid-Popp-Gasse 16/1c, 1220 Wien, Österreich
        <br />
        Telefon: +43 660 3022555
        <br />
        E-Mail:{' '}
        <a href="mailto:schlosserei@celic.at" className="text-primary font-bold hover:underline">
          schlosserei@celic.at
        </a>
      </P>
      <P>
        Wir verarbeiten personenbezogene Daten ausschließlich auf Grundlage der
        Datenschutz-Grundverordnung (DSGVO) und des österreichischen Datenschutzgesetzes (DSG).
        Im Folgenden informieren wir Sie darüber, welche Daten beim Besuch dieser Website verarbeitet
        werden.
      </P>
    </LegalSection>

    <LegalSection title="2. Hosting und Server-Logdateien">
      <P>
        Diese Website wird bei <Placeholder>Hosting-Anbieter, Anschrift</Placeholder> betrieben. Beim
        Aufruf der Website werden technisch notwendige Daten verarbeitet, insbesondere IP-Adresse,
        Datum und Uhrzeit des Zugriffs, aufgerufene Seite, Browsertyp und Betriebssystem. Diese Daten
        sind erforderlich, um die Website auszuliefern und ihre Sicherheit zu gewährleisten
        (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). Sie werden nach{' '}
        <Placeholder>Speicherdauer</Placeholder> gelöscht.
      </P>
    </LegalSection>

    <LegalSection title="3. Kontaktformular und Initiativbewerbung">
      <P>
        Wenn Sie uns über das Kontaktformular oder das Formular für Initiativbewerbungen schreiben,
        verarbeiten wir die von Ihnen eingegebenen Daten: Name, E-Mail-Adresse, Ihre Nachricht sowie
        beim Kontaktformular optional Ihre Telefonnummer. Die Angaben werden per E-Mail an uns
        übermittelt (E-Mail-Versand über <Placeholder>E-Mail-/SMTP-Anbieter</Placeholder>) und nicht
        auf der Website gespeichert.
      </P>
      <P>
        Wir verwenden die Daten ausschließlich zur Bearbeitung Ihrer Anfrage bzw. Bewerbung.
        Rechtsgrundlage ist die Durchführung vorvertraglicher Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO)
        bzw. unser berechtigtes Interesse an der Beantwortung von Anfragen (Art. 6 Abs. 1 lit. f
        DSGVO). Anfragen löschen wir nach <Placeholder>Speicherdauer Anfragen</Placeholder>,
        Bewerbungsunterlagen nach <Placeholder>Speicherdauer Bewerbungen</Placeholder>, sofern keine
        gesetzlichen Aufbewahrungspflichten entgegenstehen.
      </P>
    </LegalSection>

    <LegalSection title="4. Kontakt per Telefon, E-Mail und WhatsApp">
      <P>
        Wenn Sie uns anrufen oder eine E-Mail schreiben, verarbeiten wir Ihre Angaben zur Bearbeitung
        Ihres Anliegens (Art. 6 Abs. 1 lit. b bzw. f DSGVO).
      </P>
      <P>
        Der WhatsApp-Button ist ein einfacher Link. Erst wenn Sie ihn anklicken, werden Sie zu WhatsApp
        weitergeleitet; dann gelten die Datenschutzbestimmungen von WhatsApp Ireland Limited (
        <ExtLink href="https://www.whatsapp.com/legal/privacy-policy-eea">
          whatsapp.com/legal/privacy-policy-eea
        </ExtLink>
        ). Beim bloßen Besuch unserer Website werden keine Daten an WhatsApp übertragen.
      </P>
    </LegalSection>

    <LegalSection title="5. Google Fonts">
      <P>
        Zur einheitlichen Darstellung von Schriften lädt diese Website Schriftarten von Servern der
        Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Dabei wird Ihre
        IP-Adresse an Google übertragen. Eine Übermittlung in die USA kann nicht ausgeschlossen werden.
        Rechtsgrundlage: <Placeholder>Rechtsgrundlage klären, z. B. Einwilligung oder Schriften lokal einbinden</Placeholder>.
        Datenschutzerklärung von Google:{' '}
        <ExtLink href="https://policies.google.com/privacy">policies.google.com/privacy</ExtLink>.
      </P>
    </LegalSection>

    <LegalSection title="6. Google Maps">
      <P>
        Auf den Seiten mit Kontaktinformationen ist eine Karte von Google Maps (Google Ireland Limited)
        eingebunden. Beim Laden der Karte werden insbesondere Ihre IP-Adresse und Informationen über
        die Nutzung der Karte an Google übertragen; dabei können Cookies gesetzt werden. Eine
        Übermittlung in die USA kann nicht ausgeschlossen werden. Rechtsgrundlage:{' '}
        <Placeholder>Rechtsgrundlage klären, z. B. Einwilligung vor dem Laden der Karte</Placeholder>.
      </P>
    </LegalSection>

    <LegalSection title="7. Bilder von Unsplash">
      <P>
        Einige Symbolbilder werden direkt von den Servern der Unsplash Inc. (USA) geladen. Dabei wird
        Ihre IP-Adresse an Unsplash übertragen. Datenschutzerklärung:{' '}
        <ExtLink href="https://unsplash.com/privacy">unsplash.com/privacy</ExtLink>.
      </P>
    </LegalSection>

    <LegalSection title="8. Webanalyse mit PostHog">
      <P>
        Diese Website verwendet den Analysedienst PostHog der PostHog Inc., USA. Dabei werden
        Informationen über Ihre Nutzung der Website (z. B. aufgerufene Seiten, Verweildauer,
        Geräteinformationen) erhoben und an Server von PostHog in den USA übertragen.
        Rechtsgrundlage und Drittlandübermittlung:{' '}
        <Placeholder>klären: Einwilligung über Cookie-Banner erforderlich oder Dienst entfernen</Placeholder>.
        Datenschutzerklärung von PostHog:{' '}
        <ExtLink href="https://posthog.com/privacy">posthog.com/privacy</ExtLink>.
      </P>
    </LegalSection>

    <LegalSection title="9. Weitere eingebundene Skripte">
      <P>
        <Placeholder>
          klären: Die Website lädt derzeit Skripte von assets.emergent.sh sowie eine
          Sitzungsaufzeichnung (rrweb) von unpkg.com und cloudfront.net. Diese Skripte entfernen oder
          hier mit Anbieter, Zweck und Rechtsgrundlage beschreiben.
        </Placeholder>
      </P>
    </LegalSection>

    <LegalSection title="10. Lokale Speicherung (Hell/Dunkel-Modus)">
      <P>
        Ihre Auswahl zwischen hellem und dunklem Design wird ausschließlich lokal in Ihrem Browser
        gespeichert (Local Storage) und nicht an uns übertragen. Sie können diese Information jederzeit
        über die Einstellungen Ihres Browsers löschen.
      </P>
    </LegalSection>

    <LegalSection title="11. Ihre Rechte">
      <P>
        Ihnen stehen grundsätzlich die Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der
        Verarbeitung, Datenübertragbarkeit und Widerspruch zu. Eine erteilte Einwilligung können Sie
        jederzeit mit Wirkung für die Zukunft widerrufen. Wenden Sie sich dazu an{' '}
        <a href="mailto:schlosserei@celic.at" className="text-primary font-bold hover:underline">
          schlosserei@celic.at
        </a>
        .
      </P>
      <P>
        Wenn Sie glauben, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt,
        können Sie sich bei der Aufsichtsbehörde beschweren. In Österreich ist dies die
        Datenschutzbehörde, Barichgasse 40–42, 1030 Wien (
        <ExtLink href="https://www.dsb.gv.at">www.dsb.gv.at</ExtLink>).
      </P>
    </LegalSection>

    <P>
      Stand: <Placeholder>Datum</Placeholder>
    </P>
  </LegalPage>
);

export default DatenschutzPage;
