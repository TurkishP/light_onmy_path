export function getSessionDisplayName(name: string | null | undefined, fallback: string) {
  const trimmed = name?.trim();

  return trimmed?.length ? trimmed : fallback;
}

export function getSessionAvatarLabel(name: string | null | undefined, fallback: string) {
  const trimmed = name?.trim();

  if (!trimmed) {
    return fallback;
  }

  const parts = trimmed.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
  }

  return Array.from(trimmed).slice(0, 2).join("").toUpperCase();
}
