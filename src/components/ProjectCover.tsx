import { Picture } from "@/components/Picture";
import type { CaseStudy } from "@/types/portfolio";

interface ProjectCoverProps {
  project: CaseStudy;
  /** Wide covers span the page. The others sit two to a row. */
  wide?: boolean;
  priority?: boolean;
}

export function ProjectCover({ project, wide = false, priority }: ProjectCoverProps) {
  const { cover, slug } = project;
  const shape = wide ? "cover cover--wide" : "cover";

  if (cover.kind === "photo") {
    return (
      <div className={`${shape} cover--${slug} cover--photo`}>
        <Picture
          className="cover__photo"
          src={cover.src}
          alt={cover.alt}
          sizes={wide ? "(min-width: 1360px) 1264px, 95vw" : "(min-width: 760px) 48vw, 95vw"}
          priority={priority}
        />
      </div>
    );
  }

  return (
    <div className={`${shape} cover--${slug} cover--screens`} role="img" aria-label={cover.alt}>
      <Picture
        className="cover__desktop"
        src={cover.desktop}
        alt=""
        sizes="(min-width: 760px) 70vw, 110vw"
        priority={priority}
      />
      <Picture className="cover__phone" src={cover.phone} alt="" sizes="(min-width: 760px) 280px, 45vw" priority={priority} />
    </div>
  );
}
