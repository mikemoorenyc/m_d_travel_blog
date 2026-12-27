export const slugmaker = (title: string) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")  // remove non-url-safe characters
    .replace(/[\s-]+/g, "-")       // spaces (and repeated hyphens) become a single "-"
    .replace(/^-+|-+$/g, "");
}

export default function (title: string, slugs: string[]) {
  let s = slugs
  let i = 0;
  let trimmed = slugmaker(title);

  const recur = (str:string) => {
    if (s.includes(str)) {
      i++;
      recur(trimmed + "-" + i);
    } else {
      trimmed = str;
    }
  }
  recur(trimmed);
  return trimmed;
}
