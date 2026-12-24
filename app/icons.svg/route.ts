import { stackGroups } from "@/lib/content";
import { iconMark } from "@/lib/icons";

export const dynamic = "force-static";

/* One cached sprite for every stack icon. Inlining the paths put them in each
 * page's HTML and again in its RSC payload; `<use href="/icons.svg#slug">`
 * downloads them once for the whole site. */
export function GET() {
  const ids = new Set(stackGroups.flatMap((group) => group.items.map((item) => item.icon)));
  const symbols = [...ids]
    .map((id) => ({ id, mark: iconMark(id) }))
    .filter((icon): icon is { id: string; mark: { viewBox: string; path: string } } => Boolean(icon.mark))
    .map(({ id, mark }) => `<symbol id="${id}" viewBox="${mark.viewBox}"><path fill-rule="evenodd" d="${mark.path}"/></symbol>`)
    .join("");
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg">${symbols}</svg>`, {
    headers: { "Content-Type": "image/svg+xml" },
  });
}
