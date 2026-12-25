import Image from "next/image";

interface ProfileAvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
  imageSrc?: string;
}

const sizeClasses = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
};

const sizePx = {
  sm: 32,
  md: 40,
  lg: 48,
};

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  if (words.length === 0 || words[0] === "") return "?";
  const first = words[0][0].toUpperCase();
  const last = words.length > 1 ? words[words.length - 1][0].toUpperCase() : "";
  return first + last;
}

export default function ProfileAvatar({
  name,
  size = "md",
  imageSrc,
}: ProfileAvatarProps) {
  const px = sizePx[size];

  if (imageSrc) {
    return (
      <div
        className={`${sizeClasses[size]} rounded-full overflow-hidden shrink-0`}
        aria-label={`${name} avatar`}
        role="img"
      >
        <Image
          src={imageSrc}
          alt={`${name} profile photo`}
          width={px}
          height={px}
          className="object-cover w-full h-full"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClasses[size]} bg-brand-secondary text-white rounded-full flex items-center justify-center font-bold select-none shrink-0`}
      aria-label={`${name} avatar`}
      role="img"
    >
      {getInitials(name)}
    </div>
  );
}
