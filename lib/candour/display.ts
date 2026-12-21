import { CANDOUR_QUESTION_IDS } from "@/lib/candour/questions";
import type { CandourAssessment } from "@/lib/candour/schema";
import type { CandourSummary } from "@/lib/candour/summary";
import type { Translator } from "@/lib/i18n/translate";

/**
 * The words the screener puts on a candour reading. Pure (no React, no zod),
 * so they can be tested on their own and used by client components.
 */

type Verification = Extract<CandourAssessment, { coverage: "SEC_FILINGS" }>["verification"];

/** Every question with its verdict, in question order: the tooltip and screen-reader text of the six marks. */
export function candourLabel(summary: CandourSummary, t: Translator): string {
  if (summary.coverage === "NOT_COVERED") return t("screen.candour.notCoveredTitle");
  const list = CANDOUR_QUESTION_IDS.map(
    (id) => `${t(`screen.candour.questions.${id}`)}: ${t(`screen.candour.verdicts.${summary.verdicts[id]}`)}`,
  ).join(" · ");
  return t("screen.candour.stripLabel", { list });
}

/** "56 quotes checked against the filings: 52 word for word, 4 on pages read by OCR. 7 figures matched…" */
export function verificationText(v: Verification, t: Translator): string {
  const detail = [
    v.exact > 0 ? t("screen.candour.modal.verificationExact", { n: v.exact }) : null,
    v.approximate > 0 ? t("screen.candour.modal.verificationApproximate", { n: v.approximate }) : null,
    v.ocr > 0 ? t("screen.candour.modal.verificationOcr", { n: v.ocr }) : null,
    v.unchecked > 0 ? t("screen.candour.modal.verificationUnchecked", { n: v.unchecked }) : null,
  ]
    .filter(Boolean)
    .join(", ");
  const quotes =
    v.quotes === 1
      ? t("screen.candour.modal.verificationOne", { detail })
      : t("screen.candour.modal.verification", { n: v.quotes, detail });
  const facts =
    v.facts === 0 ? "" : v.facts === 1 ? t("screen.candour.modal.factsOne") : t("screen.candour.modal.facts", { n: v.facts });
  return [quotes, facts].filter(Boolean).join(" ");
}

/** A cited document's label: its title, with the filing date unless the title already gives it. */
export function documentLabel(doc: { title: string; filed: string | null }, formatDate: (ymd: string) => string): string {
  return doc.filed && !doc.title.includes(doc.filed) ? `${doc.title} · ${formatDate(doc.filed)}` : doc.title;
}
