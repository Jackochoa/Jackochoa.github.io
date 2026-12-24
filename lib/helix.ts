import { stackGroups, type StackEntry } from "./content";
import { iconPath } from "./icons";

/* Base pairs for the background helix, resolved on the server. Icons are
 * referenced by sprite id (see app/icons.svg/route.ts) so neither
 * `simple-icons` nor the path strings reach the client. */

export type HelixBase = { name: string; icon: string | null; asset?: string; label: string };
export type HelixRung = { left: HelixBase; right: HelixBase | null; color: string };

function toBase(entry: StackEntry): HelixBase {
  return {
    name: entry.name,
    icon: iconPath(entry.icon) ? entry.icon : null,
    asset: entry.asset,
    label: entry.badge ?? entry.name.replace(/[^A-Za-z0-9]/g, "").toUpperCase().slice(0, 4),
  };
}

/* One pass through the stack. The component repeats it to form a long strand —
 * repeating here instead would serialize every rung four times into every
 * page's payload. */
export function buildBasePairs(): HelixRung[] {
  const pairs: HelixRung[] = [];
  for (const group of stackGroups) {
    const items = group.items;
    // Monochrome: the strand takes the active chapter's tint (see globals.css).
    const color = "var(--helix-tint)";
    for (let i = 0; i < items.length; i += 2) {
      pairs.push({ left: toBase(items[i]), right: items[i + 1] ? toBase(items[i + 1]) : null, color });
    }
  }
  return pairs;
}
