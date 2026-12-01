import Link from "next/link";
import { EditionPhoto } from "./EditionPhoto";
import styles from "./EditionLanding.module.css";

function Arrow() { return <span className={styles.arrow} aria-hidden="true"><svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M4 16 16 4M4 4h12v12" stroke="currentColor" strokeWidth="1.3" /></svg></span>; }
function Brand() { return <Link href="/edities" className={styles.brand} aria-label="Go Away Day — alle edities"><span className={styles.brandMark} aria-hidden="true">g<span><Arrow /></span></span><span>GO AWAY DAY<small>ERIK & BENNO</small></span></Link>; }
function Orbit({ small = false }: { small?: boolean }) {
  return <div className={`${styles.orbit} ${small ? styles.smallOrbit : ""}`} aria-hidden="true"><div className={styles.globe}><svg viewBox="0 0 400 400" fill="none"><defs><clipPath id={small ? "small-world" : "world"}><circle cx="200" cy="200" r="177" /></clipPath></defs><g clipPath={`url(#${small ? "small-world" : "world"})`} fill="none" stroke="currentColor" strokeWidth="1"><circle cx="200" cy="200" r="177" /><ellipse cx="200" cy="200" rx="115" ry="177" /><ellipse cx="200" cy="200" rx="47" ry="177" /><ellipse cx="200" cy="200" rx="177" ry="58" /><ellipse cx="200" cy="200" rx="177" ry="125" /><path d="M23 200h354M200 23v354" /><path className={styles.land} d="m155 87 28-18 25 9 10 24 28-3 15 18-9 24-33 11-2 26 24 17-11 22-25 2-17 43-16-2-9-33-24-18 6-26-18-23 13-27-7-26 22-5Zm87 148 24 2 17 20-10 27-24 13-10-19 6-18Zm-125-61 16 11-8 22-16 7-11-18Z" /></g><path className={styles.flight} d="M74 239Q215 35 337 158" /><circle cx="74" cy="239" r="5" fill="currentColor" /><circle cx="337" cy="158" r="5" fill="currentColor" /></svg></div><span className={styles.orbitLabel}>POSSIBLE DESTINATION</span><span className={styles.orbitPoint}>52° N / 04° E <span>→</span> ?</span></div>;
}
function Header({ edition = false }: { edition?: boolean }) {return <header className={styles.header}><Brand /><nav aria-label="Hoofdnavigatie">{edition ? <Link href="/edities">Alle edities <span aria-hidden="true"><Arrow /></span></Link> : <span className={styles.headerNote}>Een traditie in de maak <span><Arrow /></span></span>}</nav></header>;}
function Footer() {return <footer className={styles.footer}><span>GO AWAY DAY <span>© {new Date().getFullYear()}</span></span><span>Twee vrienden. Genoeg te ontdekken.</span><span>ERIK <b>×</b> BENNO</span></footer>;}

export function EditionsHome() {
  return <div className={styles.shell}><div className={styles.container}><Header /><section className={styles.intro}><div><p className={styles.eyebrow}><span /> ONZE REIZEN, JAAR NA JAAR</p><h1>Even weg.<br /><em>Samen op pad.</em></h1></div><div className={styles.introAside}><p>Een paar dagen weg. Nieuwe plekken,<br className={styles.desktopBreak} /> goede verhalen en een koud biertje.</p><span>Kies je editie <span aria-hidden="true">↓</span></span></div></section><section className={styles.editionGrid} aria-label="Kies een editie"><a href="https://go-away-day.vercel.app" className={`${styles.editionCard} ${styles.maltaCard}`} aria-label="Open editie 2026 — Malta"><div className={styles.cardPhoto} style={{ backgroundImage: "url('https://go-away-day.vercel.app/images/places/valletta.jpg')" }} /><div className={styles.cardTop}><span className={styles.tag}>DE EERSTE EDITIE</span><span className={styles.cardNumber}>01 / MALTA</span></div><div className={styles.cardContent}><span className={styles.year}>2026</span><h2>Malta, wat een verhaal.</h2><p>3–7 oktober · Geschiedenis, zee en samen op avontuur.</p><div className={styles.cardAction}><span>Open editie 2026</span><Arrow /></div></div></a><Link href="/2027" className={`${styles.editionCard} ${styles.futureCard}`} aria-label="Open editie 2027 — samen plannen"><Orbit small /><div className={styles.cardTop}><span className={`${styles.tag} ${styles.activeTag}`}><i /> SAMEN IN DE MAAK</span><span className={styles.cardNumber}>02 / NEXT CHAPTER</span></div><div className={styles.cardContent}><span className={styles.year}>2027</span><h2>Het volgende hoofdstuk.</h2><p>Tien weken spinnen · Een nieuw spel, samen gebouwd.</p><div className={styles.cardAction}><span>Ontdek editie 2027</span><Arrow /></div></div></Link></section><div className={styles.nextYears}><span className={styles.plus} aria-hidden="true">+</span><div><h2>Er komen meer verhalen.</h2><p>Nieuwe jaren krijgen hier straks hun eigen plek.</p></div><span className={styles.upcoming}>2028 <span>EN VERDER</span></span></div><Footer /></div></div>;
}

export function Edition2027Home() {
  return <div className={`${styles.shell} ${styles.planningShell}`}><div className={styles.container}>
    <Header edition />
    <section className={styles.planningHero}>
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}><span /> EDITIE 2027 · TIEN BESTEMMINGEN, ÉÉN AVONTUUR</p>
        <h1>Tien weken.<br /><em>Alle kanten op.</em></h1>
        <p className={styles.heroDescription}>Vijf bestemmingen van Erik. Vijf van Benno. Geheim voor elkaar. Met dagelijkse multiplechoicevragen ontdekken we wat we allebei zoeken. Elke week laat AI een bestemming afvallen. Tot ons volgende avontuur overblijft.</p>
        <div className={styles.heroButtons}><a href="#het-spel" className={styles.primary}>Zo werkt het idee <Arrow /></a><Link href="/ideeen-2027" className={styles.secondary}>Denk mee <span aria-hidden="true">+</span></Link></div>
        <div className={styles.travelDate}><Arrow /><div>8 óf 9 t/m 12 oktober 2027<small>ONZE REIS · DE VERTREKDAG KIEZEN WE NOG</small></div></div>
      </div>
      <div className={styles.heroArt}><span className={styles.artYear}>2027</span><Orbit /><div className={styles.artCaption}><span>JULLIE ANTWOORDEN GEVEN RICHTING</span><span>DE BESTEMMING BLIJFT EEN VERRASSING</span></div></div>
    </section>
    <EditionPhoto src={`${process.env.GITHUB_PAGES === "true" ? process.env.BASE_PATH ?? "" : ""}/images/2027-goat-bar.jpg`} />
    <section className={styles.principles} aria-label="Het spelconcept voor 2027">
      <div><span>01 / GEHEIM INLEVEREN</span><h2>Vijf van jou. Vijf van mij.</h2><p>We leveren ieder vijf bestemmingen in. Je ziet je eigen keuzes, maar niet die van de ander. Samen vormen ze het vertrekpunt van het spel.</p></div>
      <div><span>02 / ELKE DAG KIEZEN</span><h2>Wat past bij ons allebei?</h2><p>Vanaf week één krijgen we dagelijks een aantal willekeurige stellingen met multiplechoice-antwoorden. Die beantwoorden we ieder vanuit onszelf.</p></div>
      <div><span>03 / DE WEKELIJKSE ONTHULLING</span><h2>AI streept er één weg.</h2><p>Aan het einde van een afvalweek beoordeelt AI de antwoorden van ons samen. Eén bestemming valt af en wordt onthuld. De rest blijft geheim.</p></div>
    </section>
    <section className={styles.planSection} id="het-spel">
      <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>HET VOORSTEL VOOR 2027</p><h2>Elke week een stap dichterbij.</h2></div><span>Van tien geheime keuzes naar één reis.</span></div>
      <div className={styles.weeks} aria-label="Voorstel: negen afvalrondes en een finale in week tien">{Array.from({ length: 10 }, (_, i) => <div key={i}><span>WEEK</span><strong>{String(i + 1).padStart(2, "0")}</strong><span>{i === 9 ? "FINALE" : `${9 - i} OVER`}</span></div>)}</div>
      <p className={styles.roundNote}><strong>Negen afvalrondes, een finale in week tien.</strong> Met tien verschillende bestemmingen blijft er na negen afvallers één over. Daarom stellen we voor om de tiende week te gebruiken voor de grote finale. Dit stemmen we nog samen af.</p>
      <div className={styles.planGrid}>
        <div className={styles.proposal}>
          <span className={styles.proposalTop}><span className={styles.tag}>HET SPELCONCEPT</span><Arrow /></span>
          <span className={styles.proposalLocation}>STELLINGEN → ANTWOORDEN → EEN AFVALLER</span><h3>De reis begint bij ons.</h3>
          <p>Wat we leuk vinden, waar we nieuwsgierig naar zijn en hoe we willen reizen: onze antwoorden geven AI richting. De bestemming die daar volgens de afgesproken spelregels het minst goed bij past, valt af.</p>
          <p>Bij de onthulling zien we welke bestemming verdwijnt, met een korte uitleg. Zo groeit de spanning, week na week.</p>
          <span className={styles.proposalRoute}>2 SPELERS <i>·</i> IEDER 5 BESTEMMINGEN <i>·</i> 1 UITKOMST</span>
          <p className={styles.gameStatus}>Dit is de beschrijving van het spel dat we gaan bouwen. De geheime invoer, dagelijkse vragen en AI-afvalrondes werken nog niet.</p>
        </div>
        <div className={styles.ideasCard}><span className={styles.ideasIcon} aria-hidden="true"><Arrow /></span><p className={styles.eyebrow}>DE VRAGEN BEDENKEN WE SAMEN</p><h3>Eerst een goed idee.</h3><p>Een leuke stelling, een betere spelregel of een verrassende onthulling? Zet het op het ideeënbord. Daar kunnen we nu al allebei ideeën toevoegen en beoordelen.</p><Link href="/ideeen-2027">Open het ideeënbord <Arrow /></Link><span className={styles.alternatives}>Een beoordeling is nog geen goedkeuring. De akkoord- en meldingsfunctie bouwen we als volgende stap.</span></div>
      </div>
    </section>
    <section className={styles.buildSection} aria-labelledby="samen-bouwen">
      <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>VOORSTEL · ZO BOUWEN WE SAMEN</p><h2 id="samen-bouwen">Om de beurt. Met elkaar.</h2></div><span>Van losse gedachte naar gezamenlijk besluit.</span></div>
      <ol className={styles.workflow}>
        <li><span>01 / VOORSTELLEN</span><h3>Jij hebt een idee.</h3><p>Erik of Benno voegt een stelling, functie of spelregel toe. Die staat klaar voor de ander.</p></li>
        <li><span>02 / REAGEREN</span><h3>De ander denkt mee.</h3><p>Die krijgt een melding in de app en kan reageren, akkoord geven of een aanpassing vragen.</p></li>
        <li><span>03 / SAMEN BESLISSEN</span><h3>Allebei achter het plan.</h3><p>Pas na akkoord van de ander is het idee goedgekeurd. Verandert het voorstel, dan kijken we er opnieuw naar.</p></li>
        <li><span>04 / BOUWEN</span><h3>Een volgende stap vooruit.</h3><p>We pakken goedgekeurde ideeën om de beurt op. Na het bouwen testen we de wijziging en houden we bij wat klaar is.</p></li>
      </ol>
      <div className={styles.accountProposal}><div><p className={styles.eyebrow}>VOORSTEL · IEDER EEN EIGEN INLOG</p><h3>Erik is Erik. Benno is Benno.</h3></div><div><p>Voor het nieuwe spel stellen we een persoonlijke, tijdelijke inlogcode per e-mail voor. Daarmee herkennen we wie een idee plaatst, wie akkoord geeft en welke vijf bestemmingen van jou zijn.</p><p>Meldingen verschijnen eerst in de app: een nieuw voorstel, een reactie of een gevraagd akkoord. E-mail- of pushmeldingen kunnen we later toevoegen.</p><span>Het bestaande ideeënbord heeft al een eigen inlog. De nieuwe code-inlog, akkoordrondes en meldingen zijn nog te bouwen.</span></div></div>
      <details className={styles.archive}><summary>Nog samen afspreken <span aria-hidden="true">+</span></summary><ul className={styles.openRules}><li>Wanneer starten de tien weken en welke vertrekmogelijkheid kiezen we: 8 of 9 oktober?</li><li>Hoeveel stellingen krijgen we per dag, en krijgen we allebei dezelfde set?</li><li>Hoe gaan we om met dubbele bestemmingen, ontbrekende antwoorden en een gelijke uitslag?</li><li>Welke criteria gebruikt AI, en gebruiken we week tien voor de finale?</li></ul></details>
    </section>
    <details className={styles.archive}><summary>Eerdere reisideeën <span aria-hidden="true">+</span></summary><p>Sicilië en de eerder besproken reizen blijven bewaard als inspiratie. Ze bepalen niet de bestemming of regels van deze nieuwe editie.</p><Link href="/preview-2027">Bekijk het eerdere Sicilië-idee <Arrow /></Link></details>
    <Footer />
  </div></div>;
}
