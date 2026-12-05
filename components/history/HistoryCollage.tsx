import Image from "next/image";
import { collageNotes, type CollageImage, type MilestoneCollage } from "@/data/history";
import { formatNumber, resolveText, type Language } from "@/lib/i18n";

// The share of the collage's width each cell takes, in image order, for the
// `sizes` hint. Mirrors the grid placements in corporate.css.
const cellShare: Record<string, [number, number, number]> = {
  "vertical-feature": [0.54, 0.46, 0.46],
  "horizontal-feature": [1, 0.42, 0.38],
  "asymmetric-editorial dominant": [0.67, 0.33, 0.75],
  "asymmetric-editorial panorama": [0.75, 0.25, 0.46],
};

function variantOf(collage: MilestoneCollage) {
  if (collage.layout === "vertical-feature") return collage.feature;
  if (collage.layout === "horizontal-feature") return collage.square;
  return collage.arrangement;
}

/**
 * Three photographs in one of the editorial patterns, filling its container.
 * `frameWidth` is the collage's rendered width as a `sizes` value per image
 * share, e.g. (share) => `${share * 48}vw`. With `load` false the cells stay
 * empty (the board mounts a milestone's photographs only near the active one).
 */
export function HistoryCollage({
  collage,
  language,
  frameWidth,
  load = true,
  index,
  total,
}: {
  collage: MilestoneCollage;
  language: Language;
  frameWidth: (share: number) => string;
  load?: boolean;
  index?: number;
  total?: number;
}) {
  const variant = variantOf(collage);
  const shares = cellShare[collage.layout === "asymmetric-editorial" ? `${collage.layout} ${variant}` : collage.layout];
  const illustrative = collage.images.filter((image) => image.illustrative).length;
  const note =
    illustrative === 0
      ? undefined
      : resolveText(illustrative === collage.images.length ? collageNotes.allIllustrative : collageNotes.othersIllustrative, language);

  return (
    <div className="collage" data-layout={collage.layout} data-variant={variant}>
      {collage.images.map((image, n) => (
        <CollageCell key={image.src} image={image} n={n} language={language} sizes={frameWidth(shares[n])} load={load} />
      ))}
      {(note || index !== undefined) && (
        <p className="collage-note">
          {index !== undefined && total !== undefined && (
            <span className="collage-count" aria-hidden="true">
              <span>{formatNumber(index + 1, language, { minimumIntegerDigits: 2 })}</span>
              <span className="collage-count-line" />
              <span>{formatNumber(total, language, { minimumIntegerDigits: 2 })}</span>
            </span>
          )}
          {note && <span className="collage-illustrative">{note.text}</span>}
        </p>
      )}
    </div>
  );
}

function CollageCell({ image, n, language, sizes, load }: { image: CollageImage; n: number; language: Language; sizes: string; load: boolean }) {
  const alt = resolveText(image.alt, language)?.text ?? "";
  const caption = resolveText(image.caption, language);
  return (
    <figure className={`collage-cell collage-cell-${n + 1}`}>
      {load && <Image src={image.src} alt={alt} fill sizes={sizes} className="collage-image" style={{ objectPosition: image.position }} />}
      {caption && <figcaption className="collage-caption">{caption.text}</figcaption>}
    </figure>
  );
}
