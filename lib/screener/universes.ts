import { AIM_COMPANIES } from "@/lib/screener/aim";
import { CAC40_COMPANIES, type ScreenableCompany } from "@/lib/screener/cac40";
import { FTSE100_COMPANIES } from "@/lib/screener/ftse100";
import { FTSE250_COMPANIES } from "@/lib/screener/ftse250";
import { MSCI_EU_SC_COMPANIES } from "@/lib/screener/msci_eu_sc";
import { RUSSELL2000_COMPANIES } from "@/lib/screener/russell2000";
import { RUSSELLMID_COMPANIES } from "@/lib/screener/russellmid";
import { SP400_COMPANIES } from "@/lib/screener/sp400";
import { SP500_COMPANIES } from "@/lib/screener/sp500";
import { TOPIXSMALL_COMPANIES } from "@/lib/screener/topixsmall";

/** The company list each screener index walks, by the index's id. */
export const SCREEN_UNIVERSES: Record<string, ScreenableCompany[]> = {
  AIM: AIM_COMPANIES,
  CAC40: CAC40_COMPANIES,
  FTSE100: FTSE100_COMPANIES,
  FTSE250: FTSE250_COMPANIES,
  RUSSELL2000: RUSSELL2000_COMPANIES,
  RUSSELLMID: RUSSELLMID_COMPANIES,
  SP400: SP400_COMPANIES,
  TOPIXSMALL: TOPIXSMALL_COMPANIES,
  EUSC: MSCI_EU_SC_COMPANIES,
  SP500: SP500_COMPANIES,
};
