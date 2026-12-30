import { useId, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { villas } from "../../data/villas";
import { bookingUrl, nextDay, toIsoDate } from "../../lib/booking";

const validate = ({ checkIn, checkOut }, today) => {
  if (checkIn && checkIn < today) return { field: "checkIn", text: "Check-in can't be in the past." };
  if (checkOut && checkOut <= (checkIn || today))
    return { field: "checkOut", text: `Check-out must be after ${checkIn ? "check-in" : "today"}.` };
  return null;
};

/**
 * Writes a WhatsApp booking request. Dates are optional: with none chosen it sends
 * the plain "I would like to book" message. Pass `villa` to fix the choice.
 *
 * layout "bar" sits in one row on wide screens, "stack" fits a sidebar.
 */
const BookingForm = ({ villa: fixedVilla, layout = "stack" }) => {
  const id = useId();
  const [slug, setSlug] = useState(fixedVilla?.slug ?? villas[0].slug);
  const [dates, setDates] = useState({ checkIn: "", checkOut: "" });
  const [chosenGuests, setChosenGuests] = useState(2);
  const [error, setError] = useState(null);
  const [sentUrl, setSentUrl] = useState(null);

  const villa = fixedVilla ?? villas.find((option) => option.slug === slug);
  const guests = Math.min(chosenGuests, villa.maxGuests);
  const today = toIsoDate(new Date());
  const isBar = layout === "bar";

  const changeDate = (field) => (event) => {
    setDates((prev) => ({ ...prev, [field]: event.target.value }));
    setError(null);
    setSentUrl(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const problem = validate(dates, today);
    setError(problem);
    if (problem) {
      event.currentTarget.elements[problem.field].focus();
      return;
    }
    const url = bookingUrl(villa.name, { ...dates, guests });
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  };

  const dateProps = (field, min) => ({
    id: `${id}-${field}`,
    name: field,
    type: "date",
    min,
    value: dates[field],
    onChange: changeDate(field),
    "aria-invalid": error?.field === field || undefined,
    "aria-describedby": error?.field === field ? `${id}-status` : undefined,
    className: "field",
  });

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Booking request">
      <div className={`grid grid-cols-2 gap-x-3 gap-y-4 ${isBar ? "lg:grid-cols-[1.2fr_1fr_1fr_0.8fr_auto] lg:items-end" : ""}`}>
        {!fixedVilla && (
          <div className="col-span-2 lg:col-span-1">
            <label className="field-label" htmlFor={`${id}-villa`}>Villa</label>
            <select
              id={`${id}-villa`}
              className="field"
              value={slug}
              onChange={(event) => {
                setSlug(event.target.value);
                setSentUrl(null);
              }}
            >
              {villas.map((option) => (
                <option key={option.slug} value={option.slug}>{option.name}</option>
              ))}
            </select>
          </div>
        )}
        <div>
          <label className="field-label" htmlFor={`${id}-checkIn`}>Check-in</label>
          <input {...dateProps("checkIn", today)} />
        </div>
        <div>
          <label className="field-label" htmlFor={`${id}-checkOut`}>Check-out</label>
          <input {...dateProps("checkOut", nextDay(dates.checkIn || today))} />
        </div>
        <div className={`col-span-2 ${isBar ? "lg:col-span-1" : ""}`}>
          <label className="field-label" htmlFor={`${id}-guests`}>Guests</label>
          <select
            id={`${id}-guests`}
            className="field"
            value={guests}
            onChange={(event) => {
              setChosenGuests(Number(event.target.value));
              setSentUrl(null);
            }}
          >
            {Array.from({ length: villa.maxGuests }, (_, i) => i + 1).map((count) => (
              <option key={count} value={count}>{count === 1 ? "1 guest" : `${count} guests`}</option>
            ))}
          </select>
        </div>
        <button type="submit" className={`btn btn-primary col-span-2 ${isBar ? "lg:col-span-1" : ""}`}>
          Book on WhatsApp
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
      <p id={`${id}-status`} role="status" className={`mt-3 text-sm ${error ? "font-medium text-danger" : "text-muted"}`}>
        {error?.text}
        {!error && sentUrl && (
          <>
            Your request is ready in WhatsApp. Didn&rsquo;t open?{" "}
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="link link-underlined font-semibold text-roof">
              Open it here
            </a>
          </>
        )}
        {!error && !sentUrl && "Opens WhatsApp with your request written. Dates are optional."}
      </p>
    </form>
  );
};

export default BookingForm;
