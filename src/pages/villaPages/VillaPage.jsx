import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import BookingForm from "../../components/ui/BookingForm";
import MobileBookBar from "../../components/villa/MobileBookBar";
import VillaCard from "../../components/villa/VillaCard";
import VillaGallery from "../../components/villa/VillaGallery";
import { groupAmenities } from "../../data/amenities";
import { villas } from "../../data/villas";
import { captionFor } from "../../lib/photos";
import { useDocumentTitle } from "../../lib/useDocumentTitle";

const FORM_ID = "book";

const Block = ({ title, children }) => (
  <section className="border-t border-line py-10 lg:py-14">
    <h2 className="text-heading">{title}</h2>
    <div className="mt-6">{children}</div>
  </section>
);

const VillaPage = ({ villa }) => {
  useDocumentTitle(villa.name);
  const photos = villa.photos.map((src) => ({ src, alt: captionFor(src, villa.name) }));
  const others = villas.filter((other) => other.slug !== villa.slug);

  return (
    <>
      <Navbar />
      <main id="main" className="page-enter pt-header">
        <div className="container-page">
          <div className="pb-8 pt-10 lg:pb-10 lg:pt-16">
            <h1 className="text-title">{villa.name}</h1>
            <p className="mt-3 text-lead text-muted">{villa.tagline}</p>
          </div>
          <VillaGallery photos={photos} />

          <div className="mt-12 grid gap-x-16 gap-y-12 lg:mt-16 lg:grid-cols-[1fr_23rem] xl:gap-x-24">
            <div className="lg:col-start-1 lg:row-start-1">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
                {villa.facts.map(({ label, value }) => (
                  <div key={label}>
                    <dt className="text-sm text-muted">{label}</dt>
                    <dd className="mt-1 font-display text-subheading font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 max-w-[65ch] space-y-5 text-lead">
                {villa.descriptions.map((text, index) => (
                  <p key={index}>{text}</p>
                ))}
              </div>
            </div>

            <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <div id={FORM_ID} className="scroll-mt-6 rounded-panel border border-line bg-surface p-6 shadow-raised lg:sticky lg:top-28">
                <h2 className="mb-5 text-heading">Book the {villa.name}</h2>
                <BookingForm villa={villa} />
              </div>
            </aside>

            <div className="lg:col-start-1 lg:row-start-2">
              <Block title="The details">
                <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
                  {villa.details.map(({ title, items }, index) => (
                    <div key={index}>
                      <h3 className="text-subheading">{title}</h3>
                      <ul className="mt-3 space-y-2.5 leading-relaxed text-muted">
                        {items.map((item, itemIndex) => (
                          <li key={itemIndex}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Block>
              <Block title="Amenities">
                <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
                  {groupAmenities(villa.amenities).map(({ title, items }) => (
                    <div key={title}>
                      <h3 className="text-subheading">{title}</h3>
                      <ul className="mt-4 space-y-3 text-muted">
                        {items.map(({ name, icon: Icon }, index) => (
                          <li key={index} className="flex items-center gap-3">
                            <Icon aria-hidden="true" strokeWidth={1.5} className="h-5 w-5 shrink-0 text-roof" />
                            {name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Block>
              <Block title="Good to know">
                <ul className="max-w-[65ch] space-y-3 leading-relaxed text-muted">
                  {villa.notes.map((note, index) => (
                    <li key={index}>{note}</li>
                  ))}
                </ul>
              </Block>
            </div>
          </div>
        </div>

        <section className="border-t border-line bg-surface py-16 lg:py-24">
          <div className="container-page">
            <h2 className="text-heading">Other ways to stay</h2>
            <div className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2">
              {others.map((other) => (
                <VillaCard key={other.slug} villa={other} brief />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      {/* Room for the fixed bar below the footer on small screens */}
      <div aria-hidden="true" className="h-[4.75rem] bg-lagoon-deep lg:hidden" />
      <MobileBookBar villa={villa} targetId={FORM_ID} />
    </>
  );
};

export default VillaPage;
