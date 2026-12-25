import type { CSSProperties } from "react";

import { Compare } from "@/components/Compare";
import { Picture } from "@/components/Picture";
import type { Cover, Placed, Scene } from "@/types/portfolio";

/** Every image carries both arrangements as CSS variables, and the stylesheet picks one by screen width. */
function placement(wide: Placed, narrow: Placed) {
  return {
    "--left": `${wide.left}%`,
    "--top": `${wide.top}%`,
    "--width": `${wide.width}%`,
    "--narrow-left": `${narrow.left}%`,
    "--narrow-top": `${narrow.top}%`,
    "--narrow-width": `${narrow.width}%`
  } as CSSProperties;
}

function SceneArt({ scene, priority }: { scene: Scene; priority: boolean }) {
  return (
    <div className="cover__scene" style={{ "--ground": scene.ground } as CSSProperties}>
      {scene.images.map((wide, index) => {
        const narrow = scene.narrow ? scene.narrow[index] : wide;
        const visibility = narrow ? "" : " cover__image--wide-only";
        return (
          <Picture
            key={wide.src}
            className={`cover__image cover__image--${wide.shape}${visibility}`}
            style={placement(wide, narrow ?? wide)}
            src={wide.src}
            alt=""
            sizes={`(min-width: 900px) ${Math.round(wide.width * 0.7)}vw, ${(narrow ?? wide).width}vw`}
            priority={priority}
          />
        );
      })}
    </div>
  );
}

interface CoverArtProps {
  cover: Cover;
  priority?: boolean;
  dragAnywhere?: boolean;
}

export function CoverArt({ cover, priority = false, dragAnywhere }: CoverArtProps) {
  if ("ground" in cover.scene) {
    return (
      <div role="img" aria-label={cover.alt}>
        <SceneArt scene={cover.scene} priority={priority} />
      </div>
    );
  }

  const { before, after } = cover.scene;
  return (
    <Compare
      before={<SceneArt scene={before} priority={priority} />}
      after={<SceneArt scene={after} priority={priority} />}
      labels={[before.label, after.label]}
      name={cover.alt}
      dragAnywhere={dragAnywhere}
    />
  );
}
