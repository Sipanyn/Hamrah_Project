import { useParams, useSearchParams } from "react-router";
import { usePreferences } from "@/preferences/use-preferences";
import { useTeamData } from "@/data/use-team-data";
import { useProjectsData } from "@/data/use-projects-data";
import MemberResumeHero from "./member-resume-hero";
import MemberResumeDetails from "./member-resume-details";
import { useCvDownload } from "./use-cv-download";
import { pageCopy } from "./member-resume.copy";
import styles from "./member-resume.module.css";
import NotFound from "@/pages/not-found/not-found";

export default function MemberResume(): React.ReactElement {
  const { slug = "" } = useParams();
  const { locale, theme } = usePreferences();
  const { members, status } = useTeamData();
  const { projects, status: projectsStatus } = useProjectsData();
  const [params] = useSearchParams();

  const copy = pageCopy[locale];
  const member = members.find((candidate) => candidate.slug === slug);
  const download = useCvDownload(slug, locale, theme, copy.pdfError);

  if (status === "loading") {
    return <p className={styles.notFound} role="status">{copy.loading}</p>;
  }

  if (status === "error") {
    return <p className={styles.notFound} role="alert">{copy.error}</p>;
  }

  if (!member) return <NotFound />;

  const ready = status === "ready" && projectsStatus === "ready";

  return (
    <article className={styles.page} data-pdf-ready={ready ? "true" : "false"}>
      <MemberResumeHero
        member={member}
        locale={locale}
        copy={copy}
        isPrint={params.get("print") === "1"}
        downloading={download.downloading}
        onDownload={download.handleDownload}
      />
      <MemberResumeDetails
        member={member}
        projects={projects}
        status={projectsStatus}
        locale={locale}
        copy={copy}
      />
    </article>
  );
}
