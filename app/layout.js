import Image from "next/image";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/fraunces";
import Icon from "./site-icon";
import { facebookUrl, instagramUrl, linktreeUrl } from "./support";
import "./globals.css";

export const metadata = {
  title: "River Run Ranch Animal Rescue",
  description: "Rescuing puppies and kittens in the Texas Hill Country",
};

function Brand() {
  return (
    <a href="/" className="brand">
      <Image src="/images/riverrunranch.png" width={72} height={72} alt="" />
      <span>River Run Ranch<small>Animal Rescue</small></span>
    </a>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="wrap header-inner">
            <Brand />
            <nav aria-label="Main">
              <a href="/">Home</a>
              <a href="/adopt">Adopt</a>
              <a href="/#about">About us</a>
              <a href="/#help">Get involved</a>
              <a href="/contact">Contact</a>
            </nav>
            <a className="button donate" href="/#support">
              <Icon name="heart" size={18} /> Donate
            </a>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <Brand />
            <p>© {new Date().getFullYear()} River Run Ranch and Animal Rescue · 501(c)(3)</p>
            <nav aria-label="Social media">
              <a href={facebookUrl}>Facebook</a>
              <a href={instagramUrl}>Instagram</a>
              <a href={linktreeUrl}>Linktree</a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
