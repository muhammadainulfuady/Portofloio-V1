import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

interface SmartImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
}

/**
 * Image component with async decoding, subtle dark shimmer placeholder while downloading
 * on slow mobile networks, and smooth fade-in upon completion (instant when cached).
 */
function SmartImage({
  className = "",
  wrapperClassName = "",
  onLoad,
  onError,
  decoding = "async",
  ...props
}: SmartImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [props.src]);

  return (
    <div className={`relative h-full w-full overflow-hidden ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="smart-img-shimmer pointer-events-none absolute inset-0"
        />
      )}
      <img
        ref={imgRef}
        decoding={decoding}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        onError={(event) => {
          setLoaded(true);
          onError?.(event);
        }}
        className={`transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${className}`}
        {...props}
      />
    </div>
  );
}

export default SmartImage;
