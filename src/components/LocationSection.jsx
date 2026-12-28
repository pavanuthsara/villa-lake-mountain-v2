import { ArrowUpRight } from "lucide-react";
import Photo from "./ui/Photo";

const distances = [
  { place: "The lake", distance: "From the garden" },
  { place: "Weligama Beach", distance: "5–7 minute drive" },
  { place: "Kai Beach Club", distance: "4 km" },
  { place: "Secret Pearl Bar", distance: "6 km" },
];

const LocationSection = () => (
  <section id="location" className="container-page py-section">
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
      <Photo
        name="entire-aerial"
        alt="The villa's green roof from above, surrounded by coconut palms and forest"
        sizes="(min-width: 1024px) 45vw, 90vw"
        className="reveal aspect-[4/3] rounded-photo lg:aspect-square"
      />
      <div>
        <h2 className="text-title">Hidden in the palms, minutes from the beach</h2>
        <p className="mt-6 max-w-[48ch] text-lead text-muted">
          The villa sits on a quiet hillside among coconut and cinnamon plantations, close to Weligama
          town and well away from its crowds.
        </p>
        <dl className="mt-10 border-t border-line">
          {distances.map(({ place, distance }) => (
            <div key={place} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
              <dt className="font-semibold">{place}</dt>
              <dd className="text-right text-muted">{distance}</dd>
            </div>
          ))}
        </dl>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Villa+Lake+Mountain+Weligama"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline mt-8"
        >
          Open in Google Maps
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </div>
  </section>
);

export default LocationSection;
