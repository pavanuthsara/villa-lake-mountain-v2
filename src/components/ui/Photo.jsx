import { useState } from "react";
import { getPhoto } from "../../lib/photos";

/**
 * Responsive photo from public/uploads. Holds its space in the photo's own average colour
 * and fades the image in once it has loaded.
 */
const Photo = ({ src: file, alt, sizes = "100vw", className = "", imgClassName = "", eager = false, onLoad }) => {
  const [loaded, setLoaded] = useState(false);
  const { src, srcSet, width, height, color } = getPhoto(file);

  const handleLoad = () => {
    if (loaded) return;
    setLoaded(true);
    onLoad?.();
  };

  return (
    <div className={`overflow-hidden ${className}`} style={{ backgroundColor: color }}>
      <img
        // A cached image can finish before React attaches onLoad
        ref={(img) => img?.complete && img.naturalWidth > 0 && handleLoad()}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
        onLoad={handleLoad}
        className={`h-full w-full object-cover transition duration-700 ease-out ${
          loaded ? "opacity-100" : "opacity-0"
        } ${imgClassName}`}
      />
    </div>
  );
};

export default Photo;
