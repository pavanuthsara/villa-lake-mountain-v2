import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

/** Button that discloses a panel. Closes on Escape, outside press, focus leaving, or a choice. */
const Menu = ({ label, buttonClassName, panelClassName = "", align = "left", children }) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeWhenFocusLeaves = (event) => {
    if (event.relatedTarget && !rootRef.current?.contains(event.relatedTarget)) setOpen(false);
  };

  return (
    <div ref={rootRef} className="relative" onBlur={closeWhenFocusLeaves}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className={buttonClassName}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 transition-transform duration-200 ease-out ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        id={panelId}
        hidden={!open}
        onClick={(event) => event.target.closest("a") && setOpen(false)}
        className={`menu-enter absolute top-full z-50 mt-3 rounded-photo border border-line bg-surface p-2 text-ink shadow-float ${
          align === "right" ? "right-0" : "left-0"
        } ${panelClassName}`}
      >
        {children}
      </div>
    </div>
  );
};

export default Menu;
