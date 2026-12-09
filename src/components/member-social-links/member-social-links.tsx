import { Link } from "react-router";

type Props = {
  title: string;
  links: {
    githubUrl: string;
    linkedinUrl: string;
    xUrl: string;
    websiteUrl: string;
  };
};

export default function MemberSocialLinks({ title, links }: Props) {
  const items = [
    { label: "GitHub", href: links.githubUrl },
    { label: "LinkedIn", href: links.linkedinUrl },
    { label: "X", href: links.xUrl },
    { label: "Website", href: links.websiteUrl },
  ].filter((item) => item.href.trim() !== "");

  if (items.length === 0) return null;

  return (
    <div className="mt-4">
      <h2 className="mb-2 text-sm font-semibold">{title}</h2>
      <div className="flex flex-wrap gap-3">
        {items.map((item) => (
          <Link
            key={item.label}
            to={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-(--text) underline underline-offset-4"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
