import { ArrowUpRight } from "lucide-react";
import { services } from "../data/services";
import { whatsappUrl } from "../lib/booking";

const ServicesSection = () => (
  <section id="services" className="on-dark bg-lagoon py-section text-white">
    <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.9fr] lg:gap-20">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <h2 className="text-title">Things we can arrange for you</h2>
        <p className="mt-6 max-w-[40ch] text-lead text-foam">
          Tell us what you would like to do and we will set it up around your stay.
        </p>
        <a
          href={whatsappUrl("Hello, I would like to ask about your services.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost-light mt-8"
        >
          Ask on WhatsApp
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
      <ul className="border-t border-lagoon-line">
        {services.map(({ title, description, icon: Icon }) => (
          <li
            key={title}
            className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-2 border-b border-lagoon-line py-7 sm:grid-cols-[2.5rem_1fr_1.5fr] sm:gap-x-6"
          >
            <Icon aria-hidden="true" strokeWidth={1.5} className="mt-0.5 h-6 w-6 text-roof-light" />
            <h3 className="text-subheading">{title}</h3>
            <p className="col-start-2 leading-relaxed text-foam sm:col-start-3">{description}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ServicesSection;
