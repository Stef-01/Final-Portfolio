import React, { useState } from "react";

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    /** Tailwind classes for the wrapper element (controls width/height/border-radius). */
    wrapperClassName?: string;
}

/**
 * Image wrapper that swaps to a plain neutral placeholder block if the source
 * fails to load, so a bad connection doesn't leave broken pictures behind.
 */
export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
    src,
    alt,
    wrapperClassName = "",
    className = "",
    style,
    onError,
    ...rest
}) => {
    const [failed, setFailed] = useState(!src);

    if (failed) {
        return (
            <div
                className={`bg-paper ${wrapperClassName} ${className}`}
                style={style}
                {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
            />
        );
    }

    return (
        <img
            // The page's HTML arrives before React, so a picture can fail before
            // onError is listening. This catches the ones that already did.
            ref={(image) => {
                if (image?.complete && image.naturalWidth === 0) setFailed(true);
            }}
            src={src}
            alt={alt}
            className={className}
            style={style}
            onError={(e) => {
                setFailed(true);
                onError?.(e);
            }}
            {...rest}
        />
    );
};
