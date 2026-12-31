import React from "react";

export function imageNoteText(note: string | undefined): string | undefined {
  if (!note) return undefined;
  // Older cache notes may use the retired phrasing; show the current neutral wording.
  return note.replace(/^Stock photo:\s*/i, "Example presentation: ");
}

export function PhotoNote({ image, note, compact = false }: {
  image: string | undefined;
  note?: string;
  compact?: boolean;
}) {
  if (image?.includes("photo-coming-soon")) return null;
  const disclosure = imageNoteText(note);
  if (!disclosure) return null;
  return <p className="Product_Photo_Note">{
    compact && image?.startsWith("/images/examples/")
      ? "Example presentation; actual appearance may vary."
      : disclosure
  }</p>;
}
