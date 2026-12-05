import type { IconType } from "react-icons";
import {
  SiDotnet,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

/**
 * Locale-independent profile data. Translatable text lives in messages/<locale>.json under
 * the same ids; dates are "YYYY-MM" and formatted per locale at render time.
 */

/** Hero skills, in display order; the first three are shown until the list is expanded. */
export const skills: ReadonlyArray<{ name: string; icon: IconType }> = [
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "C#", icon: TbBrandCSharp },
  { name: ".NET", icon: SiDotnet },
  { name: "Python", icon: SiPython },
  { name: "MySQL", icon: SiMysql },
];

export const MAIN_SKILLS_COUNT = 3;

export const experience = [
  { id: "attime", company: "AtTime", start: "2025-02", end: null },
  { id: "teknisa", company: "Teknisa", start: "2024-07", end: "2025-02" },
  { id: "outlier", company: "Outlier", start: "2024-05", end: "2024-12" },
  { id: "teamhub", company: "TeamHub", start: "2021-01", end: "2022-01" },
] as const;

export const education = [
  { id: "degree", start: "2020", end: "2023" },
  { id: "technical", start: "2017", end: "2018" },
] as const;

export const certifications = [
  { id: "efset", issuer: "EF SET", date: "2024-03", url: "https://cert.efset.org/EttSrV" },
  {
    id: "rocketseat_especializar",
    issuer: "Rocketseat",
    date: "2023-08",
    url: "https://app.rocketseat.com.br/certificates/1956682f-2b1b-42a4-accd-26ce65d39cb0",
  },
  {
    id: "rocketseat_fundamentar",
    issuer: "Rocketseat",
    date: "2023-08",
    url: "https://app.rocketseat.com.br/certificates/5c2760a6-0d77-4eff-8467-7fe5abd8f5d5",
  },
] as const;

/** Parses "YYYY" or "YYYY-MM" into a UTC date so formatting never shifts across time zones. */
export function parseMonth(value: string): Date {
  const [year, month = "1"] = value.split("-");
  return new Date(Date.UTC(Number(year), Number(month) - 1, 1));
}
