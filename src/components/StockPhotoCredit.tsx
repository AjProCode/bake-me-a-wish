import React from "react";
import { getStockPhoto } from "../data/stockPhotos";

/** Preserve the original note in catalog data for migration and SEO. */
export function imageNoteText(note: string | undefined): string | undefined {
  if (!note) return undefined;
  return note.replace(/^Stock photo:\s*/i, "Reference photo: ");
}

export function StockPhotoCredit({ slug, image, note, compact = false }: {
  slug: string;
  image: string | undefined;
  note?: string;
  compact?: boolean;
}) {
  const credit = getStockPhoto(slug, image);
  const disclosure = imageNoteText(note);
  if (image?.includes("photo-coming-soon")) return null;

  if (!credit) return disclosure ? <p className="Product_Photo_Note">{disclosure}</p> : null;

  const referenceText = disclosure?.startsWith("Reference photo:") ? disclosure :
    disclosure ? `Reference photo: ${disclosure}` : "Reference photo; actual appearance may vary.";
  return (
    <div className="Product_Photo_Note">
      {!compact && <p>{referenceText}</p>}
      <details className="Stock_Photo_Credit">
        <summary>{compact ? "Reference photo · details" : "Photo credits"}</summary>
        {compact && <p>{referenceText}</p>}
        <div>
          Photo: <a href={credit.source} target="_blank" rel="noreferrer">{credit.author}</a>
          {" · "}<a href={credit.licenseUrl} target="_blank" rel="noreferrer">{credit.license}</a>
          {" · resized"}
        </div>
      </details>
    </div>
  );
}
