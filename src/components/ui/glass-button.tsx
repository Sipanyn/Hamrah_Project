import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router";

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
  const classes = `inline-flex items-center justify-center rounded-full border border-[var(--glass-button-border)] bg-[var(--glass-button-bg)] leading-none text-[var(--text)] shadow-[inset_0_1px_0_var(--glass-button-highlight),0_5px_16px_rgb(20_44_90_/_0.12)] backdrop-blur-md transition-[background-color,border-color,box-shadow,transform] duration-200 hover:border-[var(--glass-button-hover-border)] hover:bg-[var(--glass-button-hover)] hover:shadow-[inset_0_1px_0_var(--glass-button-highlight),0_7px_20px_rgb(20_44_90_/_0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cosmic-blue/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${sizeClasses[props.size ?? "md"]} ${props.className ?? ""}`;

  if ("to" in props) {
    const { children, size: _size, className: _className, to, ...linkProps } = props;
    return <Link to={to} {...linkProps} className={classes}>{children}</Link>;
  }

  const { children, size: _size, className: _className, ...buttonProps } = props;
  return <button {...buttonProps} className={classes}>{children}</button>;
}
