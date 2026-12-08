import { useMemo } from "react";
import FilterChips from "@/components/search/filter-chips";
import { buildFilterOptions } from "@/components/search/search-utils";
import type { Project } from "@/data/project-types";
import type { TeamMember } from "@/data/team-types";

type Props = {
  projects: Project[]; members: TeamMember[]; locale: "en" | "fa"; allLabel: string;
  member: string; tag: string; setMember: (value: string) => void; setTag: (value: string) => void;
  memberLabel: string; tagLabel: string;
};

export default function ProjectFilterControls(props: Props) {
  const { projects, members, locale, allLabel } = props;
  const tags = useMemo(() => buildFilterOptions(projects, (item) => item.tech, allLabel), [projects, allLabel]);
  const people = useMemo(() => [
    { value: "all", label: allLabel },
    ...members.map((item) => ({ value: item.slug, label: item.name[locale] })),
  ], [members, locale, allLabel]);

  return <>
    <FilterChips label={props.memberLabel} value={props.member} onChange={props.setMember} options={people} />
    <FilterChips label={props.tagLabel} value={props.tag} onChange={props.setTag} options={tags} />
  </>;
}
