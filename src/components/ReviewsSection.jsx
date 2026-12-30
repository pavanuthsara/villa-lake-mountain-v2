import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import content from "../content/reviews.json";
import { GOOGLE_REVIEWS_URL } from "../data/site";
import { useSnapScroller } from "../lib/useSnapScroller";

const { heading, score, count: reviewCount, reviews } = content;

const Stars = ({ count }) => (
  <span role="img" aria-label={`${count} out of 5 stars`} className="flex gap-0.5 text-teak">
    {Array.from({ length: 5 }, (_, i) => (
      <Star key={i} aria-hidden="true" className={`h-4 w-4 ${i < count ? "fill-current" : "opacity-30"}`} />
    ))}
  </span>
);

const ReviewsSection = () => {
  const { trackRef, index, atStart, atEnd, scrollToIndex } = useSnapScroller();

  return (
    <section id="reviews" className="overflow-hidden border-t border-line bg-surface py-section">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <h2 className="text-title">{heading}</h2>
            <p className="mt-5 text-lead text-muted">
              <strong className="font-semibold text-ink">{score} out of 5</strong> from {reviewCount}{" "}
              reviews.{" "}
              <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="link link-underlined font-semibold text-roof">
                Read them on Google
              </a>
            </p>
          </div>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous reviews" disabled={atStart} onClick={() => scrollToIndex(index - 1)} className="btn-icon border border-line hover:border-ink">
              <ArrowLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Next reviews" disabled={atEnd} onClick={() => scrollToIndex(index + 1)} className="btn-icon border border-line hover:border-ink">
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>

        <ul
          ref={trackRef}
          tabIndex={0}
          aria-label="Guest reviews"
          className="bleed-track no-scrollbar relative mt-12 flex snap-x snap-mandatory gap-10 overflow-x-auto lg:gap-16"
        >
          {reviews.map((review, reviewIndex) => (
            <li key={reviewIndex} className="w-[84%] shrink-0 snap-start sm:w-[26rem] lg:w-[30rem]">
              <figure className="flex h-full flex-col border-t-2 border-ink pt-6">
                <Stars count={review.rating} />
                <blockquote className="mt-5 grow text-lg leading-relaxed">
                  <p>{review.text}</p>
                </blockquote>
                <figcaption className="mt-7">
                  <span className="block font-semibold"><bdi>{review.name}</bdi></span>
                  <span className="text-sm text-muted">{review.timeAgo}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ReviewsSection;
