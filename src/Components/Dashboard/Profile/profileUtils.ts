// The backend returns a shared placeholder image when nothing was uploaded; the design shows initials/icons instead.
const PLACEHOLDER_IMAGES = ["/default_avatar.png", "/default_image.png"];

export const getUploadedImageUrl = (url?: string | null): string | undefined =>
  url && !PLACEHOLDER_IMAGES.some((placeholder) => url.endsWith(placeholder))
    ? url
    : undefined;

// Keeps a saved value selectable even when it is not one of the fixed options (e.g. "Aunt", "grey").
export const withCurrentOption = (options: string[], current?: string | null) =>
  current && !options.includes(current) ? [...options, current] : options;

export const pluralize = (count: number, word: string) =>
  `${count} ${word}${count === 1 ? "" : "s"}`;
