import { cn } from "@/lib/utils";

type SessionAvatarProps = {
  image?: string | null;
  name?: string | null;
  fallbackLabel: string;
  className?: string;
  labelClassName?: string;
  imageClassName?: string;
};

export function SessionAvatar({
  image,
  name,
  fallbackLabel,
  className,
  labelClassName,
  imageClassName
}: SessionAvatarProps) {
  if (image) {
    return <img src={image} alt={name ? `${name} profile` : "Profile"} className={cn("object-cover", className, imageClassName)} />;
  }

  return (
    <div className={cn("flex items-center justify-center bg-gradient-to-br from-rose-200 via-orange-100 to-amber-100", className)}>
      <span className={labelClassName}>{fallbackLabel}</span>
    </div>
  );
}
