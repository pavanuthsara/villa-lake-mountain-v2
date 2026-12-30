import logo from "../../assets/vlm_logo.png";

/** The lotus mark, drawn in the current text colour so it works on any surface. */
const LogoMark = ({ className = "" }) => (
  <span
    aria-hidden="true"
    className={`block shrink-0 bg-current ${className}`}
    style={{ mask: `url(${logo}) center / contain no-repeat`, WebkitMask: `url(${logo}) center / contain no-repeat` }}
  />
);

export default LogoMark;
