import Script from "next/script";

export default function Adopt() {
  return (
    <>
      <h2>Adopt a Pet</h2>

      <p>
        Select a pet to see photos, read their story, and ask us about
        adopting them on Petfinder.
      </p>

      <div
        style={{
          marginTop: "2rem",
          padding: "clamp(0.5rem, 3vw, 2rem)",
          background: "var(--cream)",
          borderRadius: "10px",
          textAlign: "center",
        }}
      >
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
          style={{
            display: "inline-block",
            marginTop: "1rem",
            background: "var(--green-dark)",
            color: "var(--cream)",
            padding: "1rem 1.5rem",
            borderRadius: "8px",
            fontSize: "1.1rem",
          }}
        >
          Browse Pets on Petfinder
        </a>
      </div>

      <section style={{ marginTop: "2rem" }}>
        <h3>Adoption Process</h3>
        <ul>
          <li>Choose a pet and open their Petfinder profile</li>
          <li>Select “Start Your Inquiry” to get in touch with us</li>
          <li>Our team will guide you through the adoption application</li>
          <li>Meet your potential new family member</li>
        </ul>
      </section>
    </>
  );
}
