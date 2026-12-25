import { useMemo, useState, type CSSProperties } from "react";

import { Clip } from "@/components/Clip";
import { Compare } from "@/components/Compare";
import { Lightbox, type LightboxImage } from "@/components/Lightbox";
import { Picture } from "@/components/Picture";
import type { Piece } from "@/types/portfolio";

const sizes: Record<Piece["span"], string> = {
  full: "(min-width: 1500px) 1400px, 94vw",
  wide: "(min-width: 760px) 56vw, 92vw",
  half: "(min-width: 760px) 46vw, 92vw",
  narrow: "(min-width: 760px) 36vw, 92vw"
};

/** Lays out images, comparisons, clips and rules on one grid. Used by project pages and by Experience. */
export function Pieces({ pieces }: { pieces: Piece[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const images = useMemo(
    () =>
      pieces.flatMap((piece): LightboxImage[] => {
        if (piece.kind === "image") return [{ src: piece.src, alt: piece.alt, caption: piece.caption }];
        if (piece.kind === "phones") return piece.images.map((image) => ({ ...image, caption: image.alt }));
        return [];
      }),
    [pieces]
  );

  const open = (src: string) => setOpenIndex(images.findIndex((image) => image.src === src));

  const renderPiece = (piece: Piece) => {
    switch (piece.kind) {
      case "image":
        return (
          <button className="piece__open" type="button" onClick={() => open(piece.src)} aria-label={`Enlarge: ${piece.alt}`}>
            <Picture src={piece.src} alt="" sizes={piece.frame ? "300px" : sizes[piece.span]} />
          </button>
        );
      case "compare":
        return (
          <Compare
            dragAnywhere
            rest={50}
            labels={piece.labels}
            name={piece.alt}
            before={<Picture src={piece.before} alt="" sizes={piece.frame ? "300px" : sizes[piece.span]} />}
            after={<Picture src={piece.after} alt="" sizes={piece.frame ? "300px" : sizes[piece.span]} />}
          />
        );
      case "clip":
        return <Clip src={piece.src} poster={piece.poster} alt={piece.alt} />;
      case "phones":
        return (
          <div className={`phones phones--${piece.images.length}`} style={{ "--ground": piece.ground } as CSSProperties}>
            {piece.images.map((image) => (
              <button key={image.src} className="phones__item" type="button" onClick={() => open(image.src)} aria-label={`Enlarge: ${image.alt}`}>
                <Picture src={image.src} alt="" sizes="(min-width: 760px) 260px, 40vw" />
              </button>
            ))}
          </div>
        );
      case "rules":
        return (
          <dl className="rules">
            {piece.rules.map((rule) => (
              <div key={rule.value}>
                <dt>
                  {rule.swatch ? <span className="rules__swatch" style={{ background: rule.swatch }} /> : null}
                  {rule.value}
                </dt>
                <dd>{rule.meaning}</dd>
              </div>
            ))}
          </dl>
        );
    }
  };

  return (
    <>
      <div className="pieces">
        {pieces.map((piece) => {
          const frame = "frame" in piece && piece.frame ? " piece--phone" : "";
          return (
            <figure key={piece.caption} className={`piece piece--${piece.span} piece--${piece.kind}${frame}`}>
              <div className="piece__media">{renderPiece(piece)}</div>
              <figcaption>{piece.caption}</figcaption>
            </figure>
          );
        })}
      </div>
      <Lightbox images={images} index={openIndex} onChange={setOpenIndex} />
    </>
  );
}
