type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary to-secondary py-20">
      <div
        aria-hidden
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 30%, rgba(212,175,55,0.35), transparent 45%)",
        }}
      />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {eyebrow && (
          <span className="text-caption font-semibold uppercase tracking-widest text-accent">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-2 text-page-heading font-heading font-bold text-white">{title}</h1>
        {description && (
          <p className="mx-auto mt-4 max-w-2xl text-body text-white/80">{description}</p>
        )}
      </div>
    </section>
  );
}
