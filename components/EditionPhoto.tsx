import { existsSync } from "node:fs";
import { join } from "node:path";
import styles from "./EditionPhoto.module.css";

export function EditionPhoto({ src }: { src: string }) {
  // Resolved during the static build; adding the real asset triggers its display on the next deployment.
  const hasPhoto = existsSync(join(process.cwd(), "public", "images", "2027-goat-bar.jpg"));
  return <section className={`${styles.section} ${hasPhoto ? "" : styles.textOnly}`} aria-labelledby="samenwerken-2027">
    {hasPhoto && <figure className={styles.photo}>
      {/* Keep the portrait framing so both the person and the GOAT Bar sign remain visible. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} width={1368} height={1824} alt="Een vrolijk moment voor de GOAT Bar" loading="lazy" decoding="async" />
      <figcaption>GO AWAY DAY <span>ERIK × BENNO</span></figcaption>
    </figure>}
    <div className={styles.copy}>
      <p className={styles.eyebrow}>EDITIE 2027 · SAMEN AAN ZET</p>
      <h2 id="samenwerken-2027">Vanaf nu gaan we <em>samenwerken</em> aan onze volgende editie.</h2>
      <span className={styles.signature}>ERIK <b>×</b> BENNO</span>
    </div>
  </section>;
}
