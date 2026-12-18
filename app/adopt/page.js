import Image from "next/image";
import Script from "next/script";
import Icon from "../site-icon";

export default function Adopt() {
  return (
    <>
      <section id="applications" className="mast">
        <div className="wrap mast-inner">
          <div>
            <p className="eyebrow">Shelterluv applications</p>
            <h1>Adopt a pet</h1>
            <p>
              Browse available pets below. Ready to apply? Choose the application
              for your pet. Each form opens in a new tab on Shelterluv.
            </p>
            <div className="actions">
              <a className="button"
                href="https://new.shelterluv.com/matchme/adopt/TXRR/Dog"
                target="_blank"
                rel="noopener noreferrer"
              >
                Dog adoption application <Icon name="external" size={18} />
              </a>
              <a className="button"
                href="https://new.shelterluv.com/matchme/adopt/TXRR/Cat"
                target="_blank"
                rel="noopener noreferrer"
              >
                Cat adoption application <Icon name="external" size={18} />
              </a>
            </div>
          </div>
          <Image src="/images/puppies.jpg" alt="Two River Run puppies snuggled together"
            width={867} height={866} sizes="(max-width: 900px) 0px, 220px" />
        </div>
      </section>

      <div className="wrap listings">
        <Script src="https://www.petfinder.com/pet-scroller.bundle.js" />
        <pet-scroller
          s3Url="https://dbw3zep4prcju.cloudfront.net/"
          apiBase="https://psl.petfinder.com/graphql"
          organization='["TX2892"]'
          status="adoptable"
          petfinderUrl="https://www.petfinder.com/"
          hideBreed="true"
          limit="12"
          petListTitle="River Run Ranch and Animal Rescue's Adoptable Animals"
        ></pet-scroller>

        <a
          href="https://www.petfinder.com/member/us/tx/lampasas/river-run-ranch-and-animal-rescue-tx2892/"
          target="_blank"
          rel="noopener noreferrer"
          className="button outline"
        >
          Browse Pets on Petfinder
        </a>
      </div>

      <section className="wrap process">
        <h2>How to adopt</h2>
        <ol>
          <li>Open a pet’s profile on Petfinder to read their story.</li>
          <li>
            Complete the <a href="#applications">dog or cat application</a> on
            Shelterluv.
          </li>
          <li>Our team will review your application and follow up about next steps.</li>
        </ol>
        <p>
          Have a question about a pet? Select “Start Your Inquiry” on their
          Petfinder profile or <a href="/contact">contact us</a>.
        </p>
      </section>
    </>
  );
}
