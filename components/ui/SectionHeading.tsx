import { Reveal } from "@/components/motion/Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "light",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  const titleColor = theme === "dark" ? "text-white" : "text-text-primary";
  const descriptionColor = theme === "dark" ? "text-white/70" : "text-text-secondary";

  return (
    <Reveal className={`max-w-2xl ${alignment} mb-12`}>
      {eyebrow && (
        <span className="text-caption font-semibold uppercase tracking-widest text-accent">
          {eyebrow}
        </span>
      )}
      <h2 className={`text-section-heading font-heading font-bold ${titleColor} mt-2`}>
        {title}
      </h2>
      {description && (
        <p className={`text-body ${descriptionColor} mt-4`}>{description}</p>
      )}
    </Reveal>
  );
}
