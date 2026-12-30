import { Link } from "react-router-dom";
import LogoMark from "./ui/LogoMark";
import { ADDRESS, channels, EMAIL, sections, SITE_NAME } from "../data/site";
import { villas } from "../data/villas";

const columns = [
  {
    title: "Stay",
    links: villas.map(({ name, route }) => ({ name, to: route })),
  },
  {
    title: "Explore",
    links: [{ name: "Home", to: "/" }, ...sections.map(({ id, label }) => ({ name: label, to: `/#${id}` }))],
  },
  {
    title: "Also listed on",
    links: [channels.airbnb, channels.booking].filter(({ url }) => url),
  },
  {
    title: "Follow and message",
    links: [channels.whatsapp, channels.telegram, channels.instagram, channels.facebook].filter(({ url }) => url),
  },
];

const FooterLink = ({ name, to, url }) => {
  const className = "inline-flex min-h-9 items-center text-foam transition-colors hover:text-white";
  const label = <span className="link">{name}</span>;
  return to ? (
    <Link to={to} className={className}>{label}</Link>
  ) : (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>{label}</a>
  );
};

const Footer = () => (
  <footer className="on-dark relative overflow-hidden bg-lagoon-deep text-white">
    <LogoMark className="pointer-events-none absolute -bottom-24 -right-20 h-96 w-96 text-lagoon" />
    <div className="container-page relative py-16 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr] lg:gap-16">
        <div>
          <p className="flex items-center gap-3 font-display text-xl font-semibold tracking-tight">
            <LogoMark className="h-10 w-10" />
            {SITE_NAME} by Artios
          </p>
          <address className="mt-6 not-italic leading-relaxed text-foam">
            {ADDRESS.map((line, index) => (
              <span key={index} className="block">{line}</span>
            ))}
            <a href={`mailto:${EMAIL}`} className="link link-underlined mt-3 inline-block text-white">{EMAIL}</a>
          </address>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {columns.map(({ title, links }) => (
            <div key={title}>
              <h2 className="font-sans text-sm font-semibold">{title}</h2>
              <ul className="mt-3">
                {links.map((link) => (
                  <li key={link.name}><FooterLink {...link} /></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <p className="mt-16 text-sm text-foam">
        © {new Date().getFullYear()} {SITE_NAME} by Artios. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
