import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pause, Play } from "lucide-react";
import Photo from "./ui/Photo";
import BookingForm from "./ui/BookingForm";

const slides = ["hero-balcony", "hero-terrace", "hero-lakeside", "hero-bedroom"];
const SLIDE_MS = 6000;

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [firstLoaded, setFirstLoaded] = useState(false);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (!playing || !firstLoaded) return;
    const timer = setTimeout(() => setCurrent((prev) => (prev + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [playing, firstLoaded, current]);

  return (
    <section id="home" className="relative">
      <div className="on-dark relative flex min-h-[min(100svh,56rem)] flex-col justify-end overflow-hidden bg-lagoon text-white">
        <div aria-hidden="true" className="absolute inset-0">
          {slides.map(
            (name, index) =>
              // The other slides wait, so they never compete with the first paint
              (index === 0 || firstLoaded) && (
                <Photo
                  key={name}
                  name={name}
                  alt=""
                  eager={index === 0}
                  onLoad={index === 0 ? () => setFirstLoaded(true) : undefined}
                  className={`absolute inset-0 transition-opacity duration-1000 ${index === current ? "opacity-100" : "opacity-0"}`}
                />
              ),
          )}
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(8_43_40/0.88),rgb(8_43_40/0.45)_45%,rgb(8_43_40/0.1)_70%,rgb(8_43_40/0.5))]" />
        </div>

        <div className="container-page relative pb-28 pt-32 lg:pb-32">
          <h1 className="rise max-w-[13ch] text-display">Your private lakeside retreat in Weligama</h1>
          <div className="mt-7 flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
            <div className="rise" style={{ "--delay": "120ms" }}>
              <p className="max-w-[46ch] text-lead text-white/90">
                A home away from home among the palms, with the lake at the end of the garden. Take one
                floor, or the whole house.
              </p>
              <Link to="/#villas" className="btn btn-light mt-7">See the villas</Link>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setPlaying((prev) => !prev)}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                className="btn-icon h-11 w-11 hover:bg-white/10"
              >
                {playing ? (
                  <Pause aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <Play aria-hidden="true" className="h-4 w-4" />
                )}
              </button>
              {slides.map((name, index) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setCurrent(index)}
                  aria-label={`Show photo ${index + 1} of ${slides.length}`}
                  aria-current={index === current ? "true" : undefined}
                  className="group flex h-11 w-9 items-center"
                >
                  <span
                    className={`h-0.5 w-full transition-colors duration-300 ${
                      index === current ? "bg-white" : "bg-white/40 group-hover:bg-white/70"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container-page relative -mt-14">
        <div className="rise rounded-panel bg-surface p-5 shadow-float sm:p-6" style={{ "--delay": "240ms" }}>
          <BookingForm layout="bar" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
