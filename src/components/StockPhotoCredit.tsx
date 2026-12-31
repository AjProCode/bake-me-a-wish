import React from "react";
import { getStockPhoto } from "../data/stockPhotos";

export function StockPhotoCredit({ slug, image }: { slug: string; image: string | undefined }) {
  const credit = getStockPhoto(slug, image);
  if (!credit) return null;
  return (
    <div className="Stock_Photo_Credit">
      Photo: <a href={credit.source} target="_blank" rel="noreferrer">{credit.author}</a>
      {" · "}<a href={credit.licenseUrl} target="_blank" rel="noreferrer">{credit.license}</a>
      {" · resized"}
    </div>
  );
}
