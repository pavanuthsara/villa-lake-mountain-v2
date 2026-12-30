import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Images, X } from "lucide-react";
import Photo from "../ui/Photo";
import { useSnapScroller } from "../../lib/useSnapScroller";

const Lightbox = ({ photos, startIndex, onClose }) => {
  const dialogRef = useRef(null);
  const { trackRef, index, atStart, atEnd, scrollToIndex } = useSnapScroller();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    scrollToIndex(startIndex, { instant: true });
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      dialog.close();
    };
  }, [startIndex, scrollToIndex]);

  const handleKeyDown = (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    scrollToIndex(index + step);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo gallery"
      // Also fires for our own close() during unmount, when it is a no-op
      onClose={onClose}
      onKeyDown={handleKeyDown}
      className="on-dark m-0 h-dvh max-h-none w-full max-w-none bg-lagoon-deep text-white backdrop:bg-lagoon-deep open:flex open:flex-col"
    >
      <div className="flex h-header shrink-0 items-center justify-between px-gutter">
        <p aria-live="polite" className="font-medium tabular-nums">{index + 1} of {photos.length}</p>
        <button type="button" onClick={onClose} aria-label="Close gallery" className="btn-icon -mr-3 hover:bg-white/10">
          <X aria-hidden="true" className="h-6 w-6" />
        </button>
      </div>
      <ul ref={trackRef} className="no-scrollbar relative flex min-h-0 grow snap-x snap-mandatory overflow-x-auto">
        {photos.map((photo, photoIndex) => (
          <li key={photoIndex} className="flex h-full w-full shrink-0 snap-center items-center justify-center px-gutter">
            <Photo
              src={photo.src}
              alt={photo.alt}
              sizes="100vw"
              className="max-h-full rounded-photo"
              imgClassName="!h-auto !w-auto max-h-[calc(100dvh-10rem)] max-w-full !object-contain"
            />
          </li>
        ))}
      </ul>
      <div className="flex shrink-0 items-center justify-between gap-4 px-gutter py-4">
        <p className="text-sm text-foam">{photos[index].alt}</p>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous photo" disabled={atStart} onClick={() => scrollToIndex(index - 1)} className="btn-icon border border-white/30 hover:border-white">
            <ArrowLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Next photo" disabled={atEnd} onClick={() => scrollToIndex(index + 1)} className="btn-icon border border-white/30 hover:border-white">
            <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>
    </dialog>
  );
};

// First photo leads; the rest fill a 2x2 beside it (just two of them on phones)
const tileClass = (index) => {
  if (index === 0) return "col-span-2 aspect-[3/2] md:row-span-2 md:aspect-auto";
  return `aspect-[3/2] ${index > 2 ? "hidden md:block" : ""}`;
};

const VillaGallery = ({ photos }) => {
  const [openAt, setOpenAt] = useState(null);

  return (
    <div className="relative">
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {photos.slice(0, 5).map((photo, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setOpenAt(index)}
            aria-label={`Open photo: ${photo.alt}`}
            className={`group relative overflow-hidden rounded-photo ${tileClass(index)}`}
          >
            <Photo
              src={photo.src}
              alt=""
              eager={index === 0}
              sizes={index === 0 ? "(min-width: 768px) 50vw, 90vw" : "(min-width: 768px) 25vw, 45vw"}
              className="absolute inset-0"
              imgClassName="group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>
      <button type="button" onClick={() => setOpenAt(0)} className="btn btn-sm btn-light absolute bottom-3 right-3 shadow-raised md:bottom-4 md:right-4">
        <Images aria-hidden="true" className="h-4 w-4" />
        All {photos.length} photos
      </button>
      {openAt !== null && (
        <Lightbox photos={photos} startIndex={openAt} onClose={() => setOpenAt(null)} />
      )}
    </div>
  );
};

export default VillaGallery;
