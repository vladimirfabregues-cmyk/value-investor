import type { ScreenableCompany } from "@/lib/screener/cac40";

// FTSE 100 constituents from Wikipedia's "FTSE 100 Index" article (read 5 December 2026).
// Tickers use Yahoo's .L suffix (BT.A becomes BT-A.L). Sectors: the previous list's for
// continuing members, else Yahoo's profile; investment trusts are Financials, as ICB
// files them. Yahoo's sector takes precedence at screening time.
// Every ticker was checked on Yahoo Finance on 5 December 2026 and kept only if it
// had traded in the previous two weeks.
export const FTSE100_COMPANIES: ScreenableCompany[] = [
  // ── Communication Services ──
  { ticker: "AAF.L", sector: "Communication Services" }, // Airtel Africa
  { ticker: "AUTO.L", sector: "Communication Services" }, // Autotrader Group
  { ticker: "BT-A.L", sector: "Communication Services" }, // BT Group
  { ticker: "INF.L", sector: "Communication Services" }, // Informa
  { ticker: "PSON.L", sector: "Communication Services" }, // Pearson plc
  { ticker: "VOD.L", sector: "Communication Services" }, // Vodafone Group
  { ticker: "WPP.L", sector: "Communication Services" }, // WPP
  // ── Consumer Discretionary ──
  { ticker: "BRBY.L", sector: "Consumer Discretionary" }, // Burberry Group
  { ticker: "BTRW.L", sector: "Consumer Discretionary" }, // Barratt Redrow
  { ticker: "CPG.L", sector: "Consumer Discretionary" }, // Compass Group
  { ticker: "GAW.L", sector: "Consumer Discretionary" }, // Games Workshop
  { ticker: "HWDN.L", sector: "Consumer Discretionary" }, // Howdens Joinery
  { ticker: "IHG.L", sector: "Consumer Discretionary" }, // IHG Hotels & Resorts
  { ticker: "JD.L", sector: "Consumer Discretionary" }, // JD Sports
  { ticker: "KGF.L", sector: "Consumer Discretionary" }, // Kingfisher plc
  { ticker: "MKS.L", sector: "Consumer Discretionary" }, // Marks & Spencer
  { ticker: "NXT.L", sector: "Consumer Discretionary" }, // Next plc
  { ticker: "WTB.L", sector: "Consumer Discretionary" }, // Whitbread
  // ── Consumer Staples ──
  { ticker: "ABF.L", sector: "Consumer Staples" }, // Associated British Foods
  { ticker: "BATS.L", sector: "Consumer Staples" }, // British American Tobacco
  { ticker: "CCEP.L", sector: "Consumer Staples" }, // Coca-Cola Europacific Partners
  { ticker: "CCH.L", sector: "Consumer Staples" }, // Coca-Cola HBC
  { ticker: "DGE.L", sector: "Consumer Staples" }, // Diageo
  { ticker: "HLN.L", sector: "Consumer Staples" }, // Haleon
  { ticker: "IMB.L", sector: "Consumer Staples" }, // Imperial Brands
  { ticker: "RKT.L", sector: "Consumer Staples" }, // Reckitt
  { ticker: "SBRY.L", sector: "Consumer Staples" }, // Sainsbury's
  { ticker: "TSCO.L", sector: "Consumer Staples" }, // Tesco
  { ticker: "ULVR.L", sector: "Consumer Staples" }, // Unilever
  // ── Energy ──
  { ticker: "BP.L", sector: "Energy" }, // BP
  { ticker: "ITH.L", sector: "Energy" }, // Ithaca Energy
  { ticker: "SHEL.L", sector: "Energy" }, // Shell plc
  // ── Financials ──
  { ticker: "ABDN.L", sector: "Financials" }, // Aberdeen Group
  { ticker: "ADM.L", sector: "Financials" }, // Admiral Group
  { ticker: "ALW.L", sector: "Financials" }, // Alliance Witan
  { ticker: "AV.L", sector: "Financials" }, // Aviva
  { ticker: "BARC.L", sector: "Financials" }, // Barclays
  { ticker: "BGEO.L", sector: "Financials" }, // Lion Finance Group
  { ticker: "FCIT.L", sector: "Financials" }, // F & C Investment Trust
  { ticker: "HSBA.L", sector: "Financials" }, // HSBC
  { ticker: "HSX.L", sector: "Financials" }, // Hiscox
  { ticker: "ICG.L", sector: "Financials" }, // ICG
  { ticker: "IGG.L", sector: "Financials" }, // IG Group
  { ticker: "III.L", sector: "Financials" }, // 3i
  { ticker: "INVP.L", sector: "Financials" }, // Investec
  { ticker: "LGEN.L", sector: "Financials" }, // Legal & General
  { ticker: "LLOY.L", sector: "Financials" }, // Lloyds Banking Group
  { ticker: "LSEG.L", sector: "Financials" }, // London Stock Exchange Group
  { ticker: "MNG.L", sector: "Financials" }, // M&G
  { ticker: "NWG.L", sector: "Financials" }, // NatWest Group
  { ticker: "PCT.L", sector: "Financials" }, // Polar Capital Technology Trust
  { ticker: "PRU.L", sector: "Financials" }, // Prudential plc
  { ticker: "PSH.L", sector: "Financials" }, // Pershing Square Holdings
  { ticker: "SDLF.L", sector: "Financials" }, // Standard Life
  { ticker: "SMT.L", sector: "Financials" }, // Scottish Mortgage Investment Trust
  { ticker: "STAN.L", sector: "Financials" }, // Standard Chartered
  { ticker: "STJ.L", sector: "Financials" }, // St. James's Place
  // ── Health Care ──
  { ticker: "AZN.L", sector: "Health Care" }, // AstraZeneca
  { ticker: "CTEC.L", sector: "Health Care" }, // Convatec
  { ticker: "GSK.L", sector: "Health Care" }, // GSK plc
  { ticker: "SN.L", sector: "Health Care" }, // Smith & Nephew
  // ── Industrials ──
  { ticker: "BA.L", sector: "Industrials" }, // BAE Systems
  { ticker: "BAB.L", sector: "Industrials" }, // Babcock International
  { ticker: "BBY.L", sector: "Industrials" }, // Balfour Beatty
  { ticker: "BNZL.L", sector: "Industrials" }, // Bunzl
  { ticker: "DCC.L", sector: "Industrials" }, // DCC Energy
  { ticker: "DPLM.L", sector: "Industrials" }, // Diploma
  { ticker: "EXPN.L", sector: "Industrials" }, // Experian
  { ticker: "EZJ.L", sector: "Industrials" }, // EasyJet
  { ticker: "HLMA.L", sector: "Industrials" }, // Halma plc
  { ticker: "IAG.L", sector: "Industrials" }, // International Airlines Group
  { ticker: "IMI.L", sector: "Industrials" }, // IMI
  { ticker: "ITRK.L", sector: "Industrials" }, // Intertek
  { ticker: "MRO.L", sector: "Industrials" }, // Melrose Industries
  { ticker: "REL.L", sector: "Industrials" }, // RELX
  { ticker: "RR.L", sector: "Industrials" }, // Rolls-Royce Holdings
  { ticker: "RTO.L", sector: "Industrials" }, // Rentokil Initial
  { ticker: "SMIN.L", sector: "Industrials" }, // Smiths Group
  { ticker: "SPX.L", sector: "Industrials" }, // Spirax Group
  { ticker: "WEIR.L", sector: "Industrials" }, // Weir
  // ── Information Technology ──
  { ticker: "CCC.L", sector: "Information Technology" }, // Computacenter
  { ticker: "SGE.L", sector: "Information Technology" }, // Sage Group
  // ── Materials ──
  { ticker: "AAL.L", sector: "Materials" }, // Anglo American plc
  { ticker: "ANTO.L", sector: "Materials" }, // Antofagasta plc
  { ticker: "CRDA.L", sector: "Materials" }, // Croda International
  { ticker: "EDV.L", sector: "Materials" }, // Endeavour Mining
  { ticker: "FRES.L", sector: "Materials" }, // Fresnillo plc
  { ticker: "GLEN.L", sector: "Materials" }, // Glencore
  { ticker: "RIO.L", sector: "Materials" }, // Rio Tinto
  // ── Real Estate ──
  { ticker: "BBOX.L", sector: "Real Estate" }, // Tritax Big Box REIT
  { ticker: "BLND.L", sector: "Real Estate" }, // British Land
  { ticker: "LAND.L", sector: "Real Estate" }, // Land Securities
  { ticker: "LMP.L", sector: "Real Estate" }, // LondonMetric Property
  { ticker: "SGRO.L", sector: "Real Estate" }, // Segro
  // ── Utilities ──
  { ticker: "CNA.L", sector: "Utilities" }, // Centrica
  { ticker: "MTLN.L", sector: "Utilities" }, // Metlen Energy & Metals
  { ticker: "NG.L", sector: "Utilities" }, // National Grid plc
  { ticker: "SSE.L", sector: "Utilities" }, // SSE plc
  { ticker: "SVT.L", sector: "Utilities" }, // Severn Trent
  { ticker: "UU.L", sector: "Utilities" }, // United Utilities
];
