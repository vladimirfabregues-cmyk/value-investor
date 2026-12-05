export interface ScreenableCompany {
  ticker: string;
  sector: string;
}

// CAC 40 constituents from Wikipedia's "CAC 40" article (read 5 December 2026), with
// Yahoo tickers (ArcelorMittal trades as MT.AS). Sectors: the previous list's for
// continuing members, else Yahoo's profile.
// Every ticker was checked on Yahoo Finance on 5 December 2026 and kept only if it
// had traded in the previous two weeks.
export const CAC40_COMPANIES: ScreenableCompany[] = [
  // ── Communication Services ──
  { ticker: "ORA.PA", sector: "Communication Services" }, // Orange
  { ticker: "PUB.PA", sector: "Communication Services" }, // Publicis
  // ── Consumer Discretionary ──
  { ticker: "AC.PA", sector: "Consumer Discretionary" }, // Accor
  { ticker: "KER.PA", sector: "Consumer Discretionary" }, // Kering
  { ticker: "MC.PA", sector: "Consumer Discretionary" }, // LVMH
  { ticker: "ML.PA", sector: "Consumer Discretionary" }, // Michelin
  { ticker: "RMS.PA", sector: "Consumer Discretionary" }, // Hermès
  { ticker: "RNO.PA", sector: "Consumer Discretionary" }, // Renault
  { ticker: "STLAP.PA", sector: "Consumer Discretionary" }, // Stellantis
  // ── Consumer Staples ──
  { ticker: "BN.PA", sector: "Consumer Staples" }, // Danone
  { ticker: "CA.PA", sector: "Consumer Staples" }, // Carrefour
  { ticker: "OR.PA", sector: "Consumer Staples" }, // L'Oréal
  { ticker: "RI.PA", sector: "Consumer Staples" }, // Pernod Ricard
  // ── Energy ──
  { ticker: "TTE.PA", sector: "Energy" }, // TotalEnergies
  // ── Financials ──
  { ticker: "ACA.PA", sector: "Financials" }, // Crédit Agricole
  { ticker: "BNP.PA", sector: "Financials" }, // BNP Paribas
  { ticker: "CS.PA", sector: "Financials" }, // Axa
  { ticker: "ENX.PA", sector: "Financials" }, // Euronext
  { ticker: "GLE.PA", sector: "Financials" }, // Société Générale
  { ticker: "URW.PA", sector: "Financials" }, // Unibail-Rodamco-Westfield
  // ── Health Care ──
  { ticker: "EL.PA", sector: "Health Care" }, // EssilorLuxottica
  { ticker: "ERF.PA", sector: "Health Care" }, // Eurofins Scientific
  { ticker: "SAN.PA", sector: "Health Care" }, // Sanofi
  // ── Industrials ──
  { ticker: "AIR.PA", sector: "Industrials" }, // Airbus
  { ticker: "BVI.PA", sector: "Industrials" }, // Bureau Veritas
  { ticker: "DG.PA", sector: "Industrials" }, // Vinci
  { ticker: "EN.PA", sector: "Industrials" }, // Bouygues
  { ticker: "FGR.PA", sector: "Industrials" }, // Eiffage
  { ticker: "HO.PA", sector: "Industrials" }, // Thales
  { ticker: "LR.PA", sector: "Industrials" }, // Legrand
  { ticker: "SAF.PA", sector: "Industrials" }, // Safran
  { ticker: "SGO.PA", sector: "Industrials" }, // Saint-Gobain
  { ticker: "SU.PA", sector: "Industrials" }, // Schneider Electric
  // ── Information Technology ──
  { ticker: "CAP.PA", sector: "Information Technology" }, // Capgemini
  { ticker: "DSY.PA", sector: "Information Technology" }, // Dassault Systèmes
  { ticker: "STMPA.PA", sector: "Information Technology" }, // STMicroelectronics
  // ── Materials ──
  { ticker: "AI.PA", sector: "Materials" }, // Air Liquide
  { ticker: "MT.AS", sector: "Materials" }, // ArcelorMittal
  // ── Utilities ──
  { ticker: "ENGI.PA", sector: "Utilities" }, // Engie
  { ticker: "VIE.PA", sector: "Utilities" }, // Veolia
];
