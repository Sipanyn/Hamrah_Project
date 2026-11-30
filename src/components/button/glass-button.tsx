import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router";
import "./glass-button.css";

type SharedProps = {
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
};
type GlassLinkProps = SharedProps & Omit<LinkProps, "children" | "className">;
type GlassNativeButtonProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className">;
type GlassButtonProps = GlassLinkProps | GlassNativeButtonProps;

const sizeClasses = {
  sm: "gap-1.5 px-3 py-1.5 text-xs",
  md: "gap-2 px-4 py-2 text-sm",
  lg: "gap-2 px-5 py-2.5 text-sm",
};

export default function GlassButton(props: GlassButtonProps) {
  const classes = `glass-button inline-flex items-center justify-center rounded-full leading-none text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cosmic-blue/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${sizeClasses[props.size ?? "md"]} ${props.className ?? ""}`;

  if ("to" in props) {
    const { children, size: _size, className: _className, to, ...linkProps } = props;
    return <Link to={to} {...linkProps} className={classes}><span className="glass-button__content">{children}</span></Link>;
  }

  const { children, size: _size, className: _className, ...buttonProps } = props;
  return <button {...buttonProps} className={classes}><span className="glass-button__content">{children}</span></button>;
}
