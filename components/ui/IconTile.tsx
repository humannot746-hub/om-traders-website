import type { LucideIcon } from "lucide-react";

type IconTileProps = {
  icon: LucideIcon;
  className?: string;
  iconClassName?: string;
};

export function IconTile({ icon: Icon, className = "", iconClassName = "" }: IconTileProps) {
  return (
    <div
      className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-image bg-gradient-to-br from-primary via-secondary to-primary ${className}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 30%, rgba(212,175,55,0.5), transparent 55%)",
        }}
      />
      <Icon size={56} className={`relative text-white/90 ${iconClassName}`} strokeWidth={1.5} />
    </div>
  );
}
