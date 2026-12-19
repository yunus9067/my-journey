import { welcomeMessages, type Language } from "./i18n";
import type { SeasonId } from "./seasons";

export const WELCOME_PENDING_KEY = "cloudsdays_welcome_pending";

export function getWelcomeCopy(lang: Language, season: SeasonId, name: string, hour: number, random = Math.random) {
  const messages = welcomeMessages[lang];
  const greetingIndex = lang === "id" ? (hour < 11 ? 0 : hour < 15 ? 1 : hour < 18 ? 2 : 3)
    : (hour < 12 ? 0 : hour < 18 ? 1 : 2);
  const greeting = messages.greetings[greetingIndex] ?? messages.greetings[0];
  const headlines = [...messages.headlines, greeting.replace("{name}", name)];
  const subtitles = [...messages.general, messages.seasons[season]];
  return {
    headline: headlines[Math.floor(random() * headlines.length)],
    subtitle: subtitles[Math.floor(random() * subtitles.length)],
    skip: messages.skip,
  };
}
