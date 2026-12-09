
import type {
  CommandGroup,
  CommandIcon,
  GroupKey,
} from "./command-palette.types";

export const GROUP_COPY: Record<CommandGroup, GroupKey> = {
  pages: "groupPages",
  team: "groupTeam",
  projects: "groupProjects",
  posts: "groupPosts",
  actions: "groupActions",
};

export const GROUP_ORDER: CommandGroup[] = [
  "pages",
  "actions",
  "team",
  "projects",
  "posts",
];

export const ICON_PATHS: Record<CommandIcon, string> = {
  page: "M6 3h9l4 4v14H6z m9 0v4h4",
  member: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0",
  project: "M3 7h6l2 2h10v10H3z",
  post: "M5 4h14v16H5z m3 4h8 m-8 4h8 m-8 4h5",
  theme: "M20.2 15.1A8.7 8.7 0 0 1 8.9 3.8a8.8 8.8 0 1 0 11.3 11.3Z",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4",
  language: "M4 6h9 m-4 -2v2 m5 0c-1 4-4 7-7 8 m2-5c1 3 4 6 7 7 M14 20l4-9 4 9 m-6.5-3h5",
};

export function optionId(id: string): string {
  return `command-palette-option-${id}`;
}
