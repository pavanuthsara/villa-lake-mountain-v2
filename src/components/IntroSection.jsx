import Photo from "./ui/Photo";
import home from "../content/home.json";
import { captionFor } from "../lib/photos";

const { heading, text, mainPhoto, leftPhoto, middlePhoto, rightPhoto } = home.intro;

const IntroSection = () => (
  <section className="container-page py-section">
    <div className="grid gap-x-8 gap-y-6 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-12">
      <div className="lg:col-span-5 lg:pt-10">
        <h2 className="whitespace-pre-line text-title">{heading}</h2>
        <p className="mt-6 max-w-[42ch] text-lead text-muted">
          {text}
        </p>
      </div>
      <Photo
        src={mainPhoto}
        alt={captionFor(mainPhoto)}
        sizes="(min-width: 1024px) 55vw, 90vw"
        className="reveal aspect-[4/3] rounded-photo lg:col-span-7"
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:col-span-12 lg:grid-cols-12 lg:gap-x-12">
        <Photo
          src={leftPhoto}
          alt={captionFor(leftPhoto)}
          sizes="(min-width: 1024px) 25vw, 45vw"
          className="reveal aspect-[3/4] rounded-photo lg:col-span-3 lg:col-start-2"
        />
        <Photo
          src={middlePhoto}
          alt={captionFor(middlePhoto)}
          sizes="(min-width: 1024px) 25vw, 45vw"
          className="reveal aspect-[3/4] rounded-photo lg:col-span-3"
        />
        <Photo
          src={rightPhoto}
          alt={captionFor(rightPhoto)}
          sizes="(min-width: 1024px) 35vw, 90vw"
          className="reveal col-span-2 aspect-[4/3] rounded-photo lg:relative lg:col-span-5 lg:aspect-auto"
          imgClassName="object-[50%_70%] lg:absolute lg:inset-0"
        />
      </div>
    </div>
  </section>
);

export default IntroSection;
