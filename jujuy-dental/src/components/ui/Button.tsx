import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  external?: boolean;
  className?: string;
};

const styles = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  secondary: "border border-brand/30 bg-white text-brand hover:bg-brand-soft",
  light: "bg-white text-ink hover:bg-sand-soft",
};

export default function Button({ href, children, variant = "primary", external, className = "" }: Props) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-colors duration-200 active:scale-[0.98] ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
