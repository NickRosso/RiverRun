import Image from "next/image";
import Icon from "./site-icon";
import FacebookFeed from "./facebook-feed";
import Support, { facebookUrl } from "./support";

const waysToHelp = [
  { icon: "paw", title: "Adopt", text: "Meet the dogs and cats looking for homes.", href: "/adopt" },
  { icon: "home", title: "Foster", text: "Ask about giving a pet a temporary home.", href: "/contact#foster" },
  { icon: "gift", title: "Donate", text: "Help with vet bills, food, and supplies.", href: "#support" },
];

function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><Icon name="pin" size={18} /> Texas Hill Country</p>
          <h1>Find your new<br /><em>best friend.</em></h1>
          <p className="intro">
            We rescue puppies and kittens across the Texas Hill Country
            and help them find loving homes.
          </p>
          <div className="actions">
            <a className="button" href="/adopt"><Icon name="paw" /> Meet our pets</a>
            <a className="button outline" href="#help">How to help</a>
          </div>
        </div>
        <div className="portraits">
          <div className="sun">
            <Image src="/images/ringo.jpg" alt="Ringo, a River Run puppy curled up on a blanket"
              width={1018} height={1018} sizes="(max-width: 760px) 74vw, 38vw" preload />
          </div>
          <Image className="kitten" src="/images/palermo.jpg"
            alt="Palermo, an orange kitten adopted from River Run" width={2897} height={3893}
            sizes="(max-width: 760px) 32vw, 17vw" preload />
          <svg className="doodle" aria-hidden="true" viewBox="0 0 92 82" fill="none"
            stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M53 74C-32 34 17-9 43 36 56-15 110 13 53 74Z"/>
          </svg>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <nav className="wrap paths" id="help" aria-label="Ways to help">
        {waysToHelp.map(({ icon, title, text, href }) => (
          <a key={title} href={href}>
            <span className="badge"><Icon name={icon} size={31} /></span>
            <span><strong>{title} <Icon name="arrow" /></strong>{text}</span>
          </a>
        ))}
      </nav>
      <section className="about" id="about">
        <div className="wrap split">
          <div className="album">
            {["Bailey", "Samson", "Sedona", "Feta"].map(name => (
              <figure key={name}>
                <Image src={`/images/${name.toLowerCase()}.jpg`} alt={`River Run rescue ${name}`}
                  width={360} height={360} sizes="(max-width: 760px) 42vw, 23vw" />
                <figcaption>{name}</figcaption>
              </figure>
            ))}
          </div>
          <div>
            <p className="eyebrow">About River Run</p>
            <h2>A second chance in the Hill Country</h2>
            <p>
              River Run Ranch and Animal Rescue is a 501(c)(3) nonprofit.
              We take in abandoned and stray puppies and kittens, get them the
              medical care they need, and help them settle into new homes.
            </p>
            <p>
              Bailey, Samson, Sedona, and Feta are a few of the animals
              we’ve cared for. See who’s looking for a home today on our adoption page.
            </p>
            <a className="text-link" href="/adopt">See available pets <Icon name="arrow" /></a>
          </div>
        </div>
      </section>
      <div className="wrap split community">
        <Support />
        <section className="updates" aria-labelledby="updates-title">
          <div className="updates-heading">
            <h2 id="updates-title">Rescue updates</h2>
            <a className="text-link" href={facebookUrl} target="_blank" rel="noopener noreferrer">
              Facebook <Icon name="external" size={17} />
            </a>
          </div>
          <FacebookFeed pageUrl={facebookUrl} />
        </section>
      </div>
    </>
  );
}
