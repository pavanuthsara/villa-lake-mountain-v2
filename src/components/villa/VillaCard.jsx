import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Photo from "../ui/Photo";
import { captionFor } from "../../lib/photos";

const FactLine = ({ facts }) => (
  <p className="mt-2 text-[0.9375rem] font-medium">
    {facts[0].value} guests, {facts[1].value} bedrooms, {facts[2].value}{" "}
    {facts[2].value === "1" ? "bathroom" : "bathrooms"}
  </p>
);

/** `wide` puts the photo beside the text; the whole card is one link. */
const VillaCard = ({ villa, wide = false, brief = false }) => (
  <Link
    to={villa.route}
    className={`reveal group block rounded-photo ${
      wide ? "overflow-hidden bg-lagoon text-white lg:grid lg:grid-cols-[1.45fr_1fr]" : ""
    }`}
  >
    <Photo
      src={villa.card.photo}
      alt={captionFor(villa.card.photo, villa.name)}
      sizes={wide ? "(min-width: 1024px) 55vw, 90vw" : "(min-width: 768px) 45vw, 90vw"}
      className={wide ? "aspect-[3/2] lg:aspect-auto lg:min-h-[28rem]" : "aspect-[3/2] rounded-photo"}
      imgClassName="group-hover:scale-[1.03]"
    />
    <div className={wide ? "flex flex-col justify-end p-6 sm:p-10 lg:p-12" : "pt-5"}>
      <h3 className="text-heading">{villa.name}</h3>
      <FactLine facts={villa.facts} />
      {!brief && (
        <p className={`mt-3 max-w-[52ch] leading-relaxed ${wide ? "text-foam" : "text-muted"}`}>
          {villa.card.text}
        </p>
      )}
      <span className={`mt-5 inline-flex items-center gap-2 font-semibold ${wide ? "" : "text-roof"}`}>
        <span className="link">View {villa.name}</span>
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
        />
      </span>
    </div>
  </Link>
);

export default VillaCard;
