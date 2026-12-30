import { useEffect, useState } from "react";

/** Keeps booking in reach on phones; steps aside while the form itself is on screen. */
const MobileBookBar = ({ villa, targetId }) => {
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting));
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetId]);

  return (
    <aside
      aria-label={`Book the ${villa.name}`}
      inert={formVisible}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface transition-transform duration-300 ease-out lg:hidden ${
        formVisible ? "translate-y-full" : ""
      }`}
    >
      <div className="container-page flex items-center justify-between gap-4 py-3">
        <p className="leading-tight">
          <span className="block font-semibold">{villa.name}</span>
          <span className="text-sm text-muted">{villa.facts[0].value} guests</span>
        </p>
        <a href={`#${targetId}`} className="btn btn-primary btn-sm">Book now</a>
      </div>
    </aside>
  );
};

export default MobileBookBar;
