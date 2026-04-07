import { cookies } from "next/headers";

export type AppLanguage = "ko" | "en";

export async function getRequestLanguage(): Promise<AppLanguage> {
  const cookieStore = await cookies();
  const cookieValue = cookieStore.get("light-on-my-path-language")?.value;

  return cookieValue === "ko" ? "ko" : "en";
}
