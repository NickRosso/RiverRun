export const facebookUrl = "https://www.facebook.com/riverrunranchrescue/";

export const instagramUrl = "https://www.instagram.com/riverrunranchandanimalrescue/";
export const linktreeUrl = "https://linktr.ee/riverrunranchrescue";

const waysToHelp = [
  {
    label: "Donate online",
    detail: "Give through Donorbox",
    href: "https://donorbox.org/donatetoriverrunrescue",
  },
  {
    label: "Donate with Venmo",
    detail: "@Riverrunanimalrescue",
    href: "https://venmo.com/u/Riverrunanimalrescue",
  },
  {
    label: "Shop our Amazon Wish List",
    detail: "Send supplies directly to the rescue",
    href: "https://www.amazon.com/hz/wishlist/ls/2CW2P9ZJ2VJ4I",
  },
];

export default function Support() {
  return (
    <section className="support" id="support" aria-labelledby="support-title">
      <p className="eyebrow">Ways to give</p>
      <h2 id="support-title">Support River Run</h2>
      <p>Help cover food, supplies, and veterinary care for our puppies and kittens.</p>
      <ul>
        {waysToHelp.map(({ label, detail, href }) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              <span>
                {label}
                <small>{detail}</small>
              </span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
      <a
        className="linktree"
        href={linktreeUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        All our links on Linktree <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
