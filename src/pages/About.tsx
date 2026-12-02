import { useLayoutEffect } from 'react';
import { ArrowDown, ArrowRight, Heart, Target, Users } from 'lucide-react';
import './About.css';

const chapters = [
  { id: 'historien', label: 'Vores historie' },
  { id: 'vaerdier', label: 'Vores værdier' },
  { id: 'udstyr', label: 'Udstyr' },
  { id: 'traening', label: 'Træning' },
  { id: 'naeste-skridt', label: 'Næste skridt' },
];

const values = [
  { icon: Target, title: 'Kvalitet først', text: 'Et godt greb, en stabil sko eller et bat med den rette balance kan gøre en forskel. Vi går efter udstyr, der fungerer på banen, også når kampen bliver lang.' },
  { icon: Heart, title: 'Glæden ved spillet', text: 'Et langt rally, en bold reddet ved glasset eller et grin mellem pointene. Det er de øjeblikke, der får os til at booke en bane igen.' },
  { icon: Users, title: 'Plads til alle niveauer', text: 'Du behøver ikke kende alle slagene for at være med. Vi møder dig dér, hvor du er, uanset om du skal spille din første kamp eller finpudse dit spil ved nettet.' },
];

const training = [
  { title: 'Privat', text: 'Arbejd med de slag og situationer, du selv gerne vil forbedre.' },
  { title: 'Duo', text: 'Træn sammen med en makker, og bliv skarpere på jeres samspil.' },
  { title: 'Hold', text: 'Øv dig med andre spillere, og prøv teknikken af i forskellige spilsituationer.' },
];

export default function About() {
  useLayoutEffect(() => {
    const chapter = document.getElementById(window.location.hash.slice(1));
    if (chapter) {
      chapter.scrollIntoView({ behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  return (
    <div className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <img className="about-hero-image" src="/about/padelhal.webp" alt="" width="1680" height="1113" fetchPriority="high" />
        <div className="about-shell about-hero-inner">
          <div className="about-hero-copy">
            <p className="about-kicker">Om os / Sugar Padel</p>
            <h1 id="about-title">Vi spiller for<br /> <em>glæden.</em></h1>
            <p className="about-lead">Sugar Padel er skabt af padelentusiaster. Vi samler udstyr, træning og rådgivning, så du kan bruge mere tid på det sjove: at spille.</p>
            <a className="about-button about-button-accent" href="#historien">Lær os at kende <ArrowDown size={18} aria-hidden="true" /></a>
          </div>
          <p className="about-hero-tag" aria-hidden="true">SUGAR PADEL <span /> PLAY YOUR WAY</p>
        </div>
      </section>

      <nav className="about-index" aria-label="På denne side">
        <ul className="about-shell about-index-list">
          {chapters.map(({ id, label }, index) => (
            <li key={id}>
              <a href={`#${id}`}><span aria-hidden="true">0{index + 1}</span> {label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="historien" className="about-section" aria-labelledby="about-story-title">
        <div className="about-shell about-split">
          <div className="about-copy">
            <p className="about-kicker">01 / Vores historie</p>
            <h2 id="about-story-title">Det hele starter på banen.</h2>
            <p>Sugar Padel udspringer af vores egen glæde ved spillet. Padel er nemt at gå til, men der er altid noget nyt at lære: hvornår du skal lade bolden ramme glasset, hvordan du dækker nettet sammen med din makker, og hvornår det betaler sig at spille tålmodigt.</p>
            <p>Det er den oplevelse, vi vil gøre tilgængelig for flere. Derfor tilbyder vi både padeludstyr og træning, som tager udgangspunkt i dit niveau. Du behøver ikke at vide præcis, hvad du leder efter, før du går i gang.</p>
          </div>
          <figure className="about-figure about-figure-story">
            <img src="/about/faellesskab.webp" alt="Spillere på en udendørs padelbane set gennem banens gitter" width="1100" height="825" loading="lazy" decoding="async" />
            <figcaption>Fire spillere. Én bane.</figcaption>
          </figure>
        </div>
      </section>

      <section id="vaerdier" className="about-section about-values" aria-labelledby="about-values-title">
        <div className="about-shell">
          <div className="about-values-heading">
            <div>
              <p className="about-kicker">02 / Vores værdier</p>
              <h2 id="about-values-title">Det vi spiller for.</h2>
            </div>
            <p>Uanset om vi hjælper dig med at vælge et bat eller med at få mere ud af din træning, er der tre ting, vi holder fast i.</p>
          </div>
          <ul className="about-value-list">
            {values.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="udstyr" className="about-section about-gear" aria-labelledby="about-gear-title">
        <div className="about-shell about-split about-split-reversed">
          <div className="about-copy">
            <p className="about-kicker">03 / Udstyr</p>
            <h2 id="about-gear-title">Udstyr, der passer til dit spil.</h2>
            <p>Det bedste bat for din makker er ikke nødvendigvis det bedste for dig. Måske vil du have mere kontrol i de lange dueller, eller måske savner du mere fart, når du går til angreb.</p>
            <p>Det samme gælder sko og tilbehør: En sko, du står godt fast i, og et greb, der føles rigtigt i hånden, gør det lettere at koncentrere sig om spillet.</p>
            <a className="about-text-link" href="/shop">Se padeludstyr <ArrowRight size={18} aria-hidden="true" /></a>
          </div>
          <figure className="about-figure">
            <img src="/about/padeludstyr.webp" alt="To padelbat med forskellige former ligger sammen med to bolde" width="1100" height="733" loading="lazy" decoding="async" />
            <figcaption>Find den balance, der føles rigtig for dig.</figcaption>
          </figure>
        </div>
      </section>

      <section id="traening" className="about-section about-training" aria-labelledby="about-training-title">
        <div className="about-shell">
          <div className="about-split">
            <div className="about-copy">
              <p className="about-kicker">04 / Træning</p>
              <h2 id="about-training-title">Bliv bedre, bold for bold.</h2>
              <p>På en træningstime kan du øve de bolde, der driller i kamp. Sammen med en coach kan du for eksempel arbejde med returen, placeringen ved nettet eller med at aftale, hvem der tager bolden i midten.</p>
              <a className="about-text-link" href="/booking">Se træning og booking <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
            <figure className="about-figure about-figure-training">
              <img src="/about/spil.webp" alt="Padelspillere på en indendørs bane set gennem glasvæggen" width="1100" height="619" loading="lazy" decoding="async" />
              <figcaption>Fra øvelse til kamp.</figcaption>
            </figure>
          </div>
          <ul className="about-training-list" aria-label="Træningsformer">
            {training.map(({ title, text }) => (
              <li key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="naeste-skridt" className="about-section about-next" aria-labelledby="about-next-title">
        <div className="about-shell about-next-inner">
          <div>
            <p className="about-kicker">05 / Næste skridt</p>
            <h2 id="about-next-title">Vi ses på banen.</h2>
            <p>Find dit næste bat, book en træningstime, eller kontakt os, hvis du har brug for hjælp til at vælge.</p>
            <div className="about-actions">
              <a className="about-button about-button-accent" href="/booking">Book træning <ArrowRight size={18} aria-hidden="true" /></a>
              <a className="about-button about-button-outline" href="/shop">Gå til shoppen</a>
              <a className="about-text-link" href="/contact">Kontakt os <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
          <svg className="about-court-mark" viewBox="0 0 190 340" fill="none" aria-hidden="true">
            <path d="M4 4h182v332H4zM4 66h182M4 170h182M4 274h182M95 66v208" stroke="currentColor" strokeWidth="2" />
            <circle cx="95" cy="170" r="30" stroke="currentColor" strokeWidth="2" />
            <circle cx="137" cy="116" r="8" fill="currentColor" />
          </svg>
        </div>
      </section>

      <div className="about-shell about-credits">
        <details>
          <summary>Fotokreditering</summary>
          <ul>
            <li><a href="https://commons.wikimedia.org/wiki/File:Padel_court.jpg">Padelhal: Samson Ssemakadde</a> (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>)</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:Sanchez-Casal_Paddle_Tennis_Game.jpg">Udendørs padel: Jacky Cheong</a> (<a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>; beskåret)</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:Padel_rackets_and_balls.jpg">Padelbat og bolde: Anton Gustafsson</a> (<a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>; beskåret)</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:Padel_en_el_Cos_Sports_Plaza.jpg">Indendørs padel: Virpana</a> (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>)</li>
          </ul>
        </details>
      </div>
    </div>
  );
}
