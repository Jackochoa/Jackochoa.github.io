import { stackGroups } from "./content";

/* Bases for the background helix. Icons are referenced by sprite id (see
 * app/icons.svg/route.ts) so no path string reaches the client. */
export type HelixBase = { name: string; icon: string; color: string };

// One colour per kind of tool, for the pages where no project sets the tint.
const GROUP_COLORS = ["#A94E22", "#C2871B", "#1F4F7D", "#4A2BA3", "#A0305A", "#0B6B5E", "#1B7358", "#274BB5", "#8A2C6B"];

export const helixBases: HelixBase[] = stackGroups.flatMap((group, i) =>
  group.items.map(({ name, icon }) => ({ name, icon, color: GROUP_COLORS[i % GROUP_COLORS.length] })));
