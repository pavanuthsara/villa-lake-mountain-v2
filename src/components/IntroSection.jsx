import Photo from "./ui/Photo";

const IntroSection = () => (
  <section className="container-page py-section">
    <div className="grid gap-x-8 gap-y-6 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-12">
      <div className="lg:col-span-5 lg:pt-10">
        <h2 className="text-title">
          Breathe.
          <br />
          Unwind.
          <br />
          Belong.
        </h2>
        <p className="mt-6 max-w-[42ch] text-lead text-muted">
          Discover the perfect blend of authentic Sri Lankan hospitality and modern comfort. The house
          has two floors, each with its own entrance and kitchen, and one garden that runs to the lake.
        </p>
      </div>
      <Photo
        name="intro-balcony"
        alt="Guest leaning on the balcony rail with the lake behind her"
        sizes="(min-width: 1024px) 55vw, 90vw"
        className="reveal aspect-[4/3] rounded-photo lg:col-span-7"
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:col-span-12 lg:grid-cols-12 lg:gap-x-12">
        <Photo
          name="intro-hammock"
          alt="Guest resting in a hammock on the garden verandah"
          sizes="(min-width: 1024px) 25vw, 45vw"
          className="reveal aspect-[3/4] rounded-photo lg:col-span-3 lg:col-start-2"
        />
        <Photo
          name="ground-family"
          alt="Couple with their baby at the carved front door"
          sizes="(min-width: 1024px) 25vw, 45vw"
          className="reveal aspect-[3/4] rounded-photo lg:col-span-3"
        />
        <Photo
          name="intro-blessing"
          alt="A Buddhist monk greeting a family's baby at the villa"
          sizes="(min-width: 1024px) 35vw, 90vw"
          className="reveal col-span-2 aspect-[4/3] rounded-photo lg:relative lg:col-span-5 lg:aspect-auto"
          imgClassName="object-[50%_70%] lg:absolute lg:inset-0"
        />
      </div>
    </div>
  </section>
);

export default IntroSection;
