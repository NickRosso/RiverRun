import Image from "next/image";
import Icon from "../site-icon";
import Support, { facebookUrl, instagramUrl } from "../support";

export default function Contact() {
  return (
    <>
      <section className="mast">
        <div className="wrap mast-inner">
          <div>
            <p className="eyebrow">Contact River Run</p>
            <h1>Get in touch</h1>
            <p>Questions about a pet, fostering, or helping out? Call or email our rescue team.</p>
            <div className="contact-links">
              <a href="tel:+18475331110">(847) 533-1110</a>
              <a href="mailto:riverrunanimalrescue@gmail.com">riverrunanimalrescue@gmail.com</a>
            </div>
          </div>
          <Image src="/images/desiree.jpg" alt="Desiree, a River Run rescue dog" width={888} height={1318}
            sizes="(max-width: 760px) 120px, 220px" />
        </div>
      </section>
      <div className="wrap split community">
        <div className="contact-info">
          <section id="foster">
            <h2>Interested in fostering?</h2>
            <p>
              Tell us where you live and whether you’re interested in caring
              for puppies or kittens. Ask our team about current needs and
              what’s involved.
            </p>
            <a className="button" href="mailto:riverrunanimalrescue@gmail.com?subject=Fostering%20with%20River%20Run">
              Email us about fostering <Icon name="arrow" />
            </a>
          </section>
          <section>
            <h2>Where we work</h2>
            <p>We serve Granite Shoals, Horseshoe Bay, Lampasas, Marble Falls, and Kingsland, Texas.</p>
          </section>
          <div className="actions">
            <a className="text-link" href={facebookUrl}>Facebook <Icon name="external" /></a>
            <a className="text-link" href={instagramUrl}>Instagram <Icon name="external" /></a>
          </div>
        </div>
        <Support />
      </div>
    </>
  );
}
