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
        <p className={styles.eyebrow}><span /> EDITIE 2027 · EEN NIEUW BEGIN</p>
        <h1>Tien weken.<br /><em>Alle kanten op.</em></h1>
        <p className={styles.heroDescription}>Willekeurige multiplechoicevragen. Jullie antwoorden. En tien weken lang spinnen. De vragen en het spel bouwen we samen, vanaf het begin.</p>
        <div className={styles.heroButtons}><Link href="/ideeen-2027" className={styles.primary}>Deel een spelidee <Arrow /></Link><a href="#het-spel" className={styles.secondary}>Dit gaan we bouwen <span aria-hidden="true">↓</span></a></div>
        <div className={styles.travelDate}><Arrow /><div>Erik & Benno · samen aan zet<small>HET NIEUWE SPEL IS NOG IN ONTWIKKELING</small></div></div>
      </div>
      <div className={styles.heroArt}><span className={styles.artYear}>2027</span><Orbit /><div className={styles.artCaption}><span>DE WERELD LIGT OPEN</span><span>DE UITKOMST NOG OOK</span></div></div>
    </section>
    <EditionPhoto src={`${process.env.GITHUB_PAGES === "true" ? process.env.BASE_PATH ?? "" : ""}/images/2027-goat-bar.jpg`} />
    <section className={styles.principles} aria-label="Het nieuwe idee voor 2027">
      <div><span>01 / DE VRAGEN</span><h2>Willekeurig gekozen</h2><p>Multiplechoicevragen vormen de basis. Welke vragen erin komen, bouwen we samen.</p></div>
      <div><span>02 / DE ANTWOORDEN</span><h2>Jullie bepalen mee</h2><p>De antwoorden geven input aan het spel. Hoe dat precies werkt, ontwerpen we samen.</p></div>
      <div><span>03 / HET SPINNEN</span><h2>Tien weken spanning</h2><p>Tien weken lang spinnen. Het ritme en de regels leggen we samen vast.</p></div>
    </section>
    <section className={styles.planSection} id="het-spel">
      <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>HET SPEL VOOR 2027</p><h2>Een leeg canvas. Een goed begin.</h2></div><span>Samen ontwerpen. Samen bouwen.</span></div>
      <div className={styles.weeks} aria-label="Tien geplande spelweken, nog niet gestart">{Array.from({ length: 10 }, (_, i) => <div key={i}><span>WEEK</span><strong>{String(i + 1).padStart(2, "0")}</strong><span>NOG TE BOUWEN</span></div>)}</div>
      <div className={styles.planGrid}>
        <div className={styles.proposal}>
          <span className={styles.proposalTop}><span className={styles.tag}>DIT STAAT ALS IDEE</span><Arrow /></span>
          <span className={styles.proposalLocation}>VRAGEN → ANTWOORDEN → SPINNEN</span><h3>De basis is er.</h3>
          <p>Een volledig nieuwe editie met tien weken spinnen op basis van antwoorden op willekeurige multiplechoicevragen.</p>
          <span className={styles.proposalRoute}>10 WEKEN <i>·</i> MULTIPLECHOICE <i>·</i> SAMEN GEBOUWD</span>
          <p className={styles.gameStatus}>Het spel is nog niet gestart. Er zijn nog geen spelvragen, spins of uitkomsten vastgelegd.</p>
        </div>
        <div className={styles.ideasCard}><span className={styles.ideasIcon} aria-hidden="true"><Arrow /></span><p className={styles.eyebrow}>HIER BOUWEN WE SAMEN AAN</p><h3>Welke kant draaien we op?</h3><p>Wat vragen we? Hoe gebruiken we de antwoorden? En wanneer wordt er gespind? Die keuzes maken we samen.</p><Link href="/ideeen-2027">Naar het ideeënbord <Arrow /></Link><span className={styles.alternatives}>Verzamel hier ideeën voor de vragen en spelregels.</span></div>
      </div>
      <details className={styles.archive}><summary>Eerdere reisideeën <span aria-hidden="true">+</span></summary><p>Sicilië en de eerder besproken reizen blijven bewaard als inspiratie. Ze bepalen niet de bestemming of regels van deze nieuwe editie.</p><Link href="/preview-2027">Bekijk het eerdere Sicilië-idee <Arrow /></Link></details>
    </section><Footer />
  </div></div>;
}
