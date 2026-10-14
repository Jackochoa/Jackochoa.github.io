import { stackGroups } from "@/lib/content";
import { iconPath } from "@/lib/icons";

export const dynamic = "force-static";

/* One cached sprite for every stack icon. Inlining the paths put them in each
 * page's HTML and again in its RSC payload; `<use href="/icons.svg#slug">`
 * downloads them once for the whole site. */
export function GET() {
  const symbols = stackGroups
    .flatMap((group) => group.items)
    .map((item) => ({ id: item.icon, path: iconPath(item.icon) }))
    .filter((icon): icon is { id: string; path: string } => Boolean(icon.id && icon.path))
    .map(({ id, path }) => `<symbol id="${id}" viewBox="0 0 24 24"><path d="${path}"/></symbol>`)
    .join("");
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg">${symbols}</svg>`, {
    headers: { "Content-Type": "image/svg+xml" },
  });
}
