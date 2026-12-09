
export type CommandGroup =
  | "pages"
  | "team"
  | "projects"
  | "posts"
  | "actions";

export type CommandIcon =
  | "page"
  | "member"
  | "project"
  | "post"
  | "theme"
  | "language";

export type CommandItem = {
  id: string;
  group: CommandGroup;
  label: string;
  hint?: string;
  keywords?: string;
  icon: CommandIcon;
  run: () => void;
};

export type GroupKey =
  | "groupPages"
  | "groupTeam"
  | "groupProjects"
  | "groupPosts"
  | "groupActions";
