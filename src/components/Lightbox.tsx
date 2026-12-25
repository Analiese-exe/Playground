import { useEffect, useRef } from "react";

import { CloseIcon } from "@/components/icons";
import { largestFile } from "@/components/Picture";
import type { FigureItem } from "@/types/portfolio";

interface LightboxProps {
  figure: FigureItem | null;
  onClose: () => void;
}

export function Lightbox({ figure, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (figure) {
      dialogRef.current?.showModal();
    }
  }, [figure]);

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={figure?.caption ?? figure?.alt}
      onClose={onClose}
      onClick={(event) => {
        // The image and button handle their own clicks, so this is the space around them.
        if (event.target === event.currentTarget) {
          event.currentTarget.close();
        }
      }}
    >
      {figure ? (
        <>
          <button className="icon-button lightbox__close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close image">
            <CloseIcon />
          </button>
          <img src={largestFile(figure.src)} alt={figure.alt} />
          {figure.caption ? <p>{figure.caption}</p> : null}
        </>
      ) : null}
    </dialog>
  );
}
