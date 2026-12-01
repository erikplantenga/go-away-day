import { existsSync } from "node:fs";
import { join } from "node:path";
import styles from "./EditionPhoto.module.css";

export function EditionPhoto({ src }: { src: string }) {
  const imageDirectory = src.slice(0, src.lastIndexOf("/") + 1);
  const photos = [
    { file: "2027-goat-bar.jpg", src, width: 1368, height: 1824, alt: "Een vrolijk moment voor de GOAT Bar" },
    { file: "2027-samen-op-pad.jpg", src: imageDirectory + "2027-samen-op-pad.jpg", width: 1200, height: 1600, alt: "Een feestelijk moment met een geheven arm" },
  ].filter(photo => existsSync(join(process.cwd(), "public", "images", photo.file)));
  return <section className={`${styles.section} ${photos.length ? "" : styles.textOnly}`} aria-labelledby="samenwerken-2027">
    {photos.length > 0 && <div className={styles.gallery}>
      {photos.map(photo => <figure className={styles.photo} key={photo.file}>
        {/* Preserve the complete portrait framing. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" decoding="async" />
        <figcaption>GO AWAY DAY <span>2027</span></figcaption>
      </figure>)}
    </div>}
    <div className={styles.copy}>
      <p className={styles.eyebrow}>EDITIE 2027 · SAMEN AAN ZET</p>
      <h2 id="samenwerken-2027">Vanaf nu gaan we <em>samenwerken</em> aan onze volgende editie.</h2>
      <span className={styles.signature}>ERIK <b>×</b> BENNO</span>
    </div>
  </section>;
}
