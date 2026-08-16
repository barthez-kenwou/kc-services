/** Avatar avec initiales — usage interne à l'organigramme. */
const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase() ?? "")
    .join("");

interface OrgAvatarProps {
  name: string;
  large?: boolean;
}

export const OrgAvatar = ({ name, large = false }: OrgAvatarProps) => (
  <div
    className={`flex shrink-0 items-center justify-center rounded-full bg-white/10 font-display text-white ring-1 ring-white/20 ${
      large ? "size-20 text-2xl" : "size-12 text-sm"
    }`}
    aria-hidden
  >
    {initials(name)}
  </div>
);
