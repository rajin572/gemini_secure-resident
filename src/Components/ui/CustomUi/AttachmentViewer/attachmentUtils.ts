export type AttachmentKind = "image" | "video" | "pdf" | "file";

const getExtension = (url: string) =>
  url.split(/[?#]/)[0].split(".").pop()?.toLowerCase() ?? "";

export const getAttachmentKind = (url: string): AttachmentKind => {
  const ext = getExtension(url);
  if (/^(jpe?g|png|gif|webp|bmp|svg|avif)$/.test(ext)) return "image";
  if (/^(mp4|webm|ogg|mov|m4v)$/.test(ext)) return "video";
  if (ext === "pdf") return "pdf";
  return "file";
};

export const getAttachmentName = (url: string) =>
  decodeURIComponent(url.split(/[?#]/)[0].split("/").pop() || "attachment");
