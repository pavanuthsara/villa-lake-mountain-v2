import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu as MenuIcon, X } from "lucide-react";
import LogoMark from "./ui/LogoMark";
import Menu from "./ui/Menu";
import Photo from "./ui/Photo";
import { sections, SITE_NAME } from "../data/site";
import { villas } from "../data/villas";
import { bookingUrl } from "../lib/booking";

const useScrolled = (threshold) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);
  return scrolled;
};

const VillaLinks = () =>
  villas.map((villa) => (
    <NavLink
      key={villa.slug}
      to={villa.route}
      className={({ isActive }) =>
        `group flex items-center gap-4 rounded-control p-2 transition-colors hover:bg-mist ${isActive ? "bg-mist" : ""}`
      }
    >
      <Photo name={villa.card.photo} alt="" sizes="80px" className="h-14 w-20 shrink-0 rounded-[6px]" />
      <span>
        <span className="block font-semibold">{villa.name}</span>
        <span className="block text-sm text-muted">{villa.facts[0].value} guests</span>
      </span>
    </NavLink>
  ));

const BookLinks = () =>
  villas.map((villa) => (
    <a
      key={villa.slug}
      href={bookingUrl(villa.name)}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-12 items-center justify-between gap-6 rounded-control px-3 font-semibold transition-colors hover:bg-mist"
    >
      {villa.name}
      <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-muted" />
    </a>
  ));

const MobileMenu = ({ dialogRef }) => {
  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-label="Menu"
      onClick={(event) => event.target.closest("a") && close()}
      className="menu-enter m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-paper text-ink backdrop:bg-transparent"
    >
      <div className="container-page flex h-header items-center justify-between">
        <Link to="/" className="flex items-center gap-3 font-display text-lg font-semibold tracking-tight">
          <LogoMark className="h-9 w-9 text-roof" />
          {SITE_NAME}
        </Link>
        <button type="button" onClick={close} aria-label="Close menu" className="btn-icon -mr-3">
          <X aria-hidden="true" className="h-6 w-6" />
        </button>
      </div>
      <nav aria-label="Mobile" className="container-page pb-10 pt-4">
        <div className="-mx-2 space-y-1">
          <VillaLinks />
        </div>
        <ul className="mt-6 border-t border-line">
          {sections.map(({ id, label }) => (
            <li key={id} className="border-b border-line">
              <Link to={`/#${id}`} className="block py-4 font-display text-2xl font-semibold tracking-tight">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <h2 className="mt-10 text-subheading">Book on WhatsApp</h2>
        <div className="mt-3 rounded-photo border border-line bg-surface p-2">
          <BookLinks />
        </div>
      </nav>
    </dialog>
  );
};

/** `overlay` lets the bar sit transparent on a hero photo until the page scrolls. */
const Navbar = ({ overlay = false }) => {
  const scrolled = useScrolled(24);
  const { pathname } = useLocation();
  const dialogRef = useRef(null);
  const transparent = overlay && !scrolled;

  const linkClass = "inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        transparent ? "on-dark border-transparent text-white" : "border-line bg-paper text-ink"
      }`}
    >
      <div className="container-page flex h-header items-center justify-between gap-6">
        <Link
          to="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="flex min-h-11 items-center gap-3 font-display text-lg font-semibold tracking-tight"
        >
          <LogoMark className={`h-9 w-9 transition-colors duration-300 ${transparent ? "" : "text-roof"}`} />
          <span>{SITE_NAME}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          <Menu label="Villas" buttonClassName={linkClass} panelClassName="w-80">
            <VillaLinks />
          </Menu>
          {sections.map(({ id, label }) => (
            <Link key={id} to={`/#${id}`} className={linkClass}>
              <span className="link">{label}</span>
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Menu
            label="Book now"
            align="right"
            panelClassName="w-60"
            buttonClassName={`btn btn-sm ${transparent ? "btn-light" : "btn-primary"}`}
          >
            <BookLinks />
          </Menu>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => dialogRef.current?.showModal()}
          className="btn-icon -mr-3 lg:hidden"
        >
          <MenuIcon aria-hidden="true" className="h-6 w-6" />
        </button>
      </div>
      <MobileMenu dialogRef={dialogRef} />
    </header>
  );
};

export default Navbar;
