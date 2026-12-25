import { useEffect, useRef } from "react";

import { CloseIcon, NextIcon, PreviousIcon } from "@/components/icons";
import { largestFile } from "@/components/Picture";

export interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
}

interface LightboxProps {
  images: LightboxImage[];
  /** The open image, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
}

export function Lightbox({ images, index, onChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const image = index === null ? null : images[index];
  const isOpen = image !== null;

  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.showModal();
    }
  }, [isOpen]);

  const step = (by: number) => {
    if (index !== null) {
      onChange((index + by + images.length) % images.length);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Larger image"
      onClose={() => onChange(null)}
      onKeyDown={(event) => {
        // On an image wider than the screen, the arrows scroll it instead.
        const view = event.target as HTMLElement;
        const isScrolling = view.classList.contains("lightbox__view") && view.scrollWidth > view.clientWidth;
        if (event.key === "ArrowRight" && !isScrolling) step(1);
        if (event.key === "ArrowLeft" && !isScrolling) step(-1);
        // The Experience section also listens for Escape. Here it should only close the image.
        if (event.key === "Escape") event.stopPropagation();
      }}
      onClick={(event) => {
        // The picture ignores the pointer, so a click on or around it lands on its frame.
        const target = event.target as HTMLElement;
        if (target === event.currentTarget || target.classList.contains("lightbox__view")) {
          event.currentTarget.close();
        }
      }}
    >
      {image ? (
        <>
          {/* On phones a wide screen opens tall enough to read, and scrolls sideways. */}
          <div className="lightbox__view" tabIndex={0} role="group" aria-label="Image">
            <img src={largestFile(image.src)} alt={image.alt} />
          </div>
          <div className="lightbox__bar">
            <p aria-live="polite">{image.caption}</p>
            {images.length > 1 ? (
              <>
                <button className="icon-button" type="button" onClick={() => step(-1)} aria-label="Previous image">
                  <PreviousIcon />
                </button>
                <button className="icon-button" type="button" onClick={() => step(1)} aria-label="Next image">
                  <NextIcon />
                </button>
              </>
            ) : null}
            <button className="icon-button" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close image">
              <CloseIcon />
            </button>
          </div>
        </>
      ) : null}
    </dialog>
  );
}
