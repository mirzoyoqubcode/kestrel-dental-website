import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[78rem] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

type IntroProps = {
  id: string;
  title: string;
  children?: ReactNode;
  tone?: "dark" | "light";
};

/** Section heading plus a short lead paragraph, used in the left column of most sections. */
export function SectionIntro({ id, title, children, tone = "dark" }: IntroProps) {
  return (
    <>
      <h2
        id={id}
        className={`font-display text-[clamp(2.25rem,5vw,3.25rem)] font-light leading-[1.05] tracking-[-0.02em] ${
          tone === "dark" ? "text-slate" : "text-enamel"
        }`}
      >
        {title}
      </h2>
      {children ? (
        <div className={`mt-4 max-w-[26rem] space-y-3 text-[1.0625rem] ${tone === "dark" ? "text-slate-2" : "text-enamel/75"}`}>
          {children}
        </div>
      ) : null}
    </>
  );
}
