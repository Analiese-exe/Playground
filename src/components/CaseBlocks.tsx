import { Fragment } from "react";

import { Picture } from "@/components/Picture";
import type { Block, FigureItem } from "@/types/portfolio";

/** Turns [text](https://...) into links. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/);

  return (
    <>
      {parts.map((part, index) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return link ? (
          <a key={index} href={link[2]} target="_blank" rel="noreferrer">
            {link[1]}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        );
      })}
    </>
  );
}

const sizesFor = {
  phones: "(min-width: 760px) 260px, 62vw",
  pair: "(min-width: 760px) 440px, 92vw",
  wide: "(min-width: 1000px) 900px, 92vw"
};

interface CaseBlocksProps {
  blocks: Block[];
  onEnlarge: (figure: FigureItem) => void;
}

export function CaseBlocks({ blocks, onEnlarge }: CaseBlocksProps) {
  return (
    <>
      {blocks.map((block, index) => {
        if (typeof block === "string") {
          return (
            <p key={index}>
              <RichText text={block} />
            </p>
          );
        }

        if ("list" in block) {
          return (
            <ul key={index}>
              {block.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }

        if ("cost" in block) {
          return (
            <div key={index} className="cost">
              <h3>What it cost</h3>
              <p>{block.cost}</p>
            </div>
          );
        }

        if ("table" in block) {
          const { caption, head, rows } = block.table;
          return (
            <table key={index}>
              <caption>{caption}</caption>
              <thead>
                <tr>
                  {head.map((cell) => (
                    <th key={cell} scope="col">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, column) => (
                      <td key={head[column]} data-label={head[column]}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          );
        }

        return (
          <div key={index} className={`figures figures--${block.layout}`}>
            {block.figures.map((figure) => (
              <figure key={figure.src}>
                <button type="button" onClick={() => onEnlarge(figure)} aria-label={`Enlarge image: ${figure.alt}`}>
                  <Picture src={figure.src} alt="" sizes={sizesFor[block.layout]} />
                </button>
                {figure.caption ? <figcaption>{figure.caption}</figcaption> : null}
              </figure>
            ))}
          </div>
        );
      })}
    </>
  );
}
