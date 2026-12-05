import type { ScreenableCompany } from "@/lib/screener/cac40";

// FTSE 250 constituents from Wikipedia's "FTSE 250 Index" article (read 5 December 2026).
// Tickers use Yahoo's .L suffix. Sectors: the previous list's for continuing members,
// else Yahoo's profile; investment trusts are Financials, as ICB files them. Yahoo's
// sector takes precedence at screening time.
// Every ticker was checked on Yahoo Finance on 5 December 2026 and kept only if it
// had traded in the previous two weeks.
export const FTSE250_COMPANIES: ScreenableCompany[] = [
  // ── Communication Services ──
  { ticker: "ATG.L", sector: "Communication Services" }, // Auction Technology Group
  { ticker: "BMY.L", sector: "Communication Services" }, // Bloomsbury Publishing
  { ticker: "FOUR.L", sector: "Communication Services" }, // 4imprint
  { ticker: "GAMA.L", sector: "Communication Services" }, // Gamma Communications
  { ticker: "HTWS.L", sector: "Communication Services" }, // Helios Towers
  { ticker: "ITV.L", sector: "Communication Services" }, // ITV
  { ticker: "MONY.L", sector: "Communication Services" }, // MONY Group
  { ticker: "RMV.L", sector: "Communication Services" }, // Rightmove
  { ticker: "TEP.L", sector: "Communication Services" }, // Telecom Plus
  // ── Consumer Discretionary ──
  { ticker: "AO.L", sector: "Consumer Discretionary" }, // AO World
  { ticker: "ASC.L", sector: "Consumer Discretionary" }, // ASOS
  { ticker: "BAG.L", sector: "Consumer Discretionary" }, // A.G. Barr
  { ticker: "BCG.L", sector: "Consumer Discretionary" }, // Baltic Classifieds
  { ticker: "BKG.L", sector: "Consumer Discretionary" }, // Berkeley Group Holdings
  { ticker: "BME.L", sector: "Consumer Discretionary" }, // B&M
  { ticker: "BOWL.L", sector: "Consumer Discretionary" }, // Hollywood Bowl Group
  { ticker: "BWY.L", sector: "Consumer Discretionary" }, // Bellway
  { ticker: "CURY.L", sector: "Consumer Discretionary" }, // Currys
  { ticker: "DNLM.L", sector: "Consumer Discretionary" }, // Dunelm Group
  { ticker: "DOCS.L", sector: "Consumer Discretionary" }, // Dr. Martens
  { ticker: "DOM.L", sector: "Consumer Discretionary" }, // Domino's Pizza
  { ticker: "ENT.L", sector: "Consumer Discretionary" }, // Entain
  { ticker: "FGP.L", sector: "Consumer Discretionary" }, // FirstGroup
  { ticker: "FRAS.L", sector: "Consumer Discretionary" }, // Frasers Group
  { ticker: "GNC.L", sector: "Consumer Discretionary" }, // Greencore
  { ticker: "GRG.L", sector: "Consumer Discretionary" }, // Greggs
  { ticker: "HFD.L", sector: "Consumer Discretionary" }, // Halfords
  { ticker: "INCH.L", sector: "Consumer Discretionary" }, // Inchcape
  { ticker: "JDW.L", sector: "Consumer Discretionary" }, // Wetherspoons (Yahoo: J D Wetherspoon plc)
  { ticker: "MAB.L", sector: "Consumer Discretionary" }, // Mitchells & Butlers
  { ticker: "MEGP.L", sector: "Consumer Discretionary" }, // ME Group International
  { ticker: "MOON.L", sector: "Consumer Discretionary" }, // Moonpig
  { ticker: "OCDO.L", sector: "Consumer Discretionary" }, // Ocado Group
  { ticker: "PETS.L", sector: "Consumer Discretionary" }, // Pets at Home
  { ticker: "PFD.L", sector: "Consumer Discretionary" }, // Premier Foods
  { ticker: "PPH.L", sector: "Consumer Discretionary" }, // PPHE Hotel Group
  { ticker: "PRN.L", sector: "Consumer Discretionary" }, // Princes Group
  { ticker: "PSN.L", sector: "Consumer Discretionary" }, // Persimmon
  { ticker: "RNK.L", sector: "Consumer Discretionary" }, // Rank Group
  { ticker: "SAGA.L", sector: "Consumer Discretionary" }, // Saga
  { ticker: "SMWH.L", sector: "Consumer Discretionary" }, // WHSmith (Yahoo: WH Smith PLC)
  { ticker: "SSPG.L", sector: "Consumer Discretionary" }, // SSP Group
  { ticker: "THG.L", sector: "Consumer Discretionary" }, // THG
  { ticker: "TW.L", sector: "Consumer Discretionary" }, // Taylor Wimpey
  { ticker: "VTY.L", sector: "Consumer Discretionary" }, // Vistry Group
  { ticker: "WIX.L", sector: "Consumer Discretionary" }, // Wickes
  { ticker: "WIZZ.L", sector: "Consumer Discretionary" }, // Wizz Air
  { ticker: "WOSG.L", sector: "Consumer Discretionary" }, // Watches of Switzerland
  // ── Consumer Staples ──
  { ticker: "AEP.L", sector: "Consumer Staples" }, // AEP Plantations
  { ticker: "APN.L", sector: "Consumer Staples" }, // Applied Nutrition
  { ticker: "COA.L", sector: "Consumer Staples" }, // Coats Group
  { ticker: "CWK.L", sector: "Consumer Staples" }, // Cranswick
  { ticker: "HFG.L", sector: "Consumer Staples" }, // Hilton Food Group
  { ticker: "TATE.L", sector: "Consumer Staples" }, // Tate & Lyle
  { ticker: "YNGA.L", sector: "Consumer Staples" }, // Young's
  // ── Energy ──
  { ticker: "CWR.L", sector: "Energy" }, // Ceres Power
  { ticker: "DRX.L", sector: "Energy" }, // Drax Group
  { ticker: "ENOG.L", sector: "Energy" }, // Energean
  { ticker: "ENQ.L", sector: "Energy" }, // EnQuest
  { ticker: "HBR.L", sector: "Energy" }, // Harbour Energy
  { ticker: "HTG.L", sector: "Energy" }, // Hunting
  { ticker: "SEIT.L", sector: "Energy" }, // SDCL Efficiency Income Trust
  // ── Financials ──
  { ticker: "3IN.L", sector: "Financials" }, // 3i Infrastructure
  { ticker: "AAS.L", sector: "Financials" }, // Aberdeen Asia Focus
  { ticker: "AGT.L", sector: "Financials" }, // AVI Global Trust
  { ticker: "AIE.L", sector: "Financials" }, // Ashoka India Equity Investment Trust
  { ticker: "AJB.L", sector: "Financials" }, // AJ Bell
  { ticker: "ASHM.L", sector: "Financials" }, // Ashmore Group
  { ticker: "ASL.L", sector: "Financials" }, // Aberforth Smaller Companies Trust
  { ticker: "ATR.L", sector: "Financials" }, // Schroder Asian Total Return Investment Company
  { ticker: "ATT.L", sector: "Financials" }, // Allianz Technology Trust
  { ticker: "BGFD.L", sector: "Financials" }, // Baillie Gifford Japan Trust
  { ticker: "BHMG.L", sector: "Financials" }, // BH Macro
  { ticker: "BNKR.L", sector: "Financials" }, // Bankers Investment Trust
  { ticker: "BPCR.L", sector: "Financials" }, // Biopharma Credit
  { ticker: "BPT.L", sector: "Financials" }, // Bridgepoint Group
  { ticker: "BRGE.L", sector: "Financials" }, // BlackRock Greater Europe Investment Trust
  { ticker: "BRSC.L", sector: "Financials" }, // BlackRock Smaller Companies Trust
  { ticker: "BRWM.L", sector: "Financials" }, // BlackRock World Mining Trust
  { ticker: "BUT.L", sector: "Financials" }, // Brunner Investment Trust
  { ticker: "CBG.L", sector: "Financials" }, // Close Brothers Group
  { ticker: "CGT.L", sector: "Financials" }, // Capital Gearing Trust
  { ticker: "CLDN.L", sector: "Financials" }, // Caledonia Investments
  { ticker: "CMCX.L", sector: "Financials" }, // CMC Markets
  { ticker: "CORD.L", sector: "Financials" }, // Cordiant Digital Infrastructure
  { ticker: "CSN.L", sector: "Financials" }, // Chesnara
  { ticker: "CTY.L", sector: "Financials" }, // City of London Investment Trust
  { ticker: "EDIN.L", sector: "Financials" }, // Edinburgh Investment Trust
  { ticker: "EMG.L", sector: "Financials" }, // Man Group
  { ticker: "ESCT.L", sector: "Financials" }, // European Smaller Companies Trust
  { ticker: "EWG.L", sector: "Financials" }, // Eurowag
  { ticker: "EWI.L", sector: "Financials" }, // Edinburgh Worldwide Investment Trust
  { ticker: "FCH.L", sector: "Financials" }, // Funding Circle
  { ticker: "FCSS.L", sector: "Financials" }, // Fidelity China Special Situations
  { ticker: "FEML.L", sector: "Financials" }, // Fidelity Emerging Markets
  { ticker: "FEV.L", sector: "Financials" }, // Fidelity European Trust
  { ticker: "FGEN.L", sector: "Financials" }, // Foresight Environmental Infrastructure
  { ticker: "FGT.L", sector: "Financials" }, // Finsbury Growth & Income Trust
  { ticker: "FSG.L", sector: "Financials" }, // Foresight Group
  { ticker: "FSV.L", sector: "Financials" }, // Fidelity Special Values
  { ticker: "GCP.L", sector: "Financials" }, // GCP Infrastructure Investments
  { ticker: "GROW.L", sector: "Financials" }, // Molten Ventures
  { ticker: "GSCT.L", sector: "Financials" }, // Global Smaller Companies Trust
  { ticker: "HANA.L", sector: "Financials" }, // Hansa Investment Company
  { ticker: "HFEL.L", sector: "Financials" }, // Henderson Far East Income
  { ticker: "HGT.L", sector: "Financials" }, // Hg Capital Trust
  { ticker: "HICL.L", sector: "Financials" }, // HICL Infrastructure Company
  { ticker: "HRI.L", sector: "Financials" }, // Herald Investment Trust
  { ticker: "HSL.L", sector: "Financials" }, // Henderson Smaller Companies Investment Trust
  { ticker: "HVPE.L", sector: "Financials" }, // HarbourVest Global Private Equity
  { ticker: "IAD.L", sector: "Financials" }, // Invesco Asia Dragon Trust
  { ticker: "ICGT.L", sector: "Financials" }, // ICG Enterprise Trust
  { ticker: "IGET.L", sector: "Financials" }, // Invesco Global Equity Income Trust
  { ticker: "IHP.L", sector: "Financials" }, // IntegraFin Holdings
  { ticker: "INPP.L", sector: "Financials" }, // International Public Partnerships
  { ticker: "IPO.L", sector: "Financials" }, // IP Group
  { ticker: "JAM.L", sector: "Financials" }, // JPMorgan American Investment Trust
  { ticker: "JCH.L", sector: "Financials" }, // JPMorgan Claverhouse Investment Trust
  { ticker: "JEDT.L", sector: "Financials" }, // JPMorgan European Discovery
  { ticker: "JEGI.L", sector: "Financials" }, // JPMorgan European Growth & Income
  { ticker: "JEMI.L", sector: "Financials" }, // JPMorgan Emerging Markets Dividend Income
  { ticker: "JFJ.L", sector: "Financials" }, // JPMorgan Japanese Investment Trust
  { ticker: "JGGI.L", sector: "Financials" }, // JPMorgan Global Growth & Income
  { ticker: "JMGI.L", sector: "Financials" }, // JPMorgan Emerging Markets Growth & Income
  { ticker: "JUP.L", sector: "Financials" }, // Jupiter Fund Management
  { ticker: "LRE.L", sector: "Financials" }, // Lancashire Holdings
  { ticker: "LWDB.L", sector: "Financials" }, // Law Debenture
  { ticker: "MNKS.L", sector: "Financials" }, // Monks Investment Trust
  { ticker: "MNTN.L", sector: "Financials" }, // Schiehallion Fund
  { ticker: "MRC.L", sector: "Financials" }, // Mercantile Investment Trust
  { ticker: "MRCH.L", sector: "Financials" }, // Merchants Trust
  { ticker: "MTRO.L", sector: "Financials" }, // Metro Bank
  { ticker: "MUT.L", sector: "Financials" }, // Murray Income Trust
  { ticker: "MYI.L", sector: "Financials" }, // Murray International Trust
  { ticker: "N91.L", sector: "Financials" }, // Ninety One
  { ticker: "NAIT.L", sector: "Financials" }, // North American Income Trust
  { ticker: "NAS.L", sector: "Financials" }, // North Atlantic Smaller Companies Investment Trust
  { ticker: "NBPE.L", sector: "Financials" }, // Neuberger Private Equity Partners
  { ticker: "OCI.L", sector: "Financials" }, // Oakley Capital Investments
  { ticker: "OSB.L", sector: "Financials" }, // OSB Group
  { ticker: "PAG.L", sector: "Financials" }, // Paragon Banking Group
  { ticker: "PCGH.L", sector: "Financials" }, // Polar Capital Global Healthcare Trust
  { ticker: "PEY.L", sector: "Financials" }, // Partners Group Private Equity
  { ticker: "PHI.L", sector: "Financials" }, // Pacific Horizon Investment Trust
  { ticker: "PIN.L", sector: "Financials" }, // Pantheon International
  { ticker: "PINT.L", sector: "Financials" }, // Pantheon Infrastructure
  { ticker: "PLUS.L", sector: "Financials" }, // Plus500
  { ticker: "PNL.L", sector: "Financials" }, // Personal Assets Trust
  { ticker: "POLN.L", sector: "Financials" }, // Pollen Street Group
  { ticker: "PPET.L", sector: "Financials" }, // Patria Private Equity Trust
  { ticker: "QLT.L", sector: "Financials" }, // Quilter
  { ticker: "RAT.L", sector: "Financials" }, // Rathbones
  { ticker: "RCP.L", sector: "Financials" }, // RIT Capital Partners
  { ticker: "RICA.L", sector: "Financials" }, // Ruffer Investment Company
  { ticker: "RTW.L", sector: "Financials" }, // RTW Biotech Opportunities
  { ticker: "SAIN.L", sector: "Financials" }, // Scottish American Investment Company
  { ticker: "SDP.L", sector: "Financials" }, // Schroder AsiaPacific Fund
  { ticker: "SEQI.L", sector: "Financials" }, // Sequoia Economic Infrastructure Income Fund
  { ticker: "SHAW.L", sector: "Financials" }, // Shawbrook Bank
  { ticker: "SOI.L", sector: "Financials" }, // Schroder Oriental Income Fund
  { ticker: "SSIT.L", sector: "Financials" }, // Seraphim Space Investment Trust
  { ticker: "TBCG.L", sector: "Financials" }, // TBC Bank
  { ticker: "TEM.L", sector: "Financials" }, // Templeton Emerging Markets Investment Trust
  { ticker: "TFIF.L", sector: "Financials" }, // Twentyfour Income Fund
  { ticker: "TMPL.L", sector: "Financials" }, // Temple Bar Investment Trust
  { ticker: "TRIG.L", sector: "Financials" }, // The Renewables Infrastructure Group
  { ticker: "TRY.L", sector: "Financials" }, // TR Property Investment Trust
  { ticker: "UEM.L", sector: "Financials" }, // Utilico Emerging Markets
  { ticker: "USA.L", sector: "Financials" }, // Baillie Gifford US Growth Trust
  { ticker: "VEIL.L", sector: "Financials" }, // Vietnam Enterprise Investments
  { ticker: "VOF.L", sector: "Financials" }, // VinaCapital Vietnam Opportunity Fund
  { ticker: "WWH.L", sector: "Financials" }, // Worldwide Healthcare Trust
  { ticker: "XPS.L", sector: "Financials" }, // XPS Pensions
  // ── Health Care ──
  { ticker: "CVSG.L", sector: "Health Care" }, // CVS Group
  { ticker: "HIK.L", sector: "Health Care" }, // Hikma Pharmaceuticals
  { ticker: "ONT.L", sector: "Health Care" }, // Oxford Nanopore Technologies
  // ── Industrials ──
  { ticker: "ATYM.L", sector: "Industrials" }, // Atalaya Mining
  { ticker: "AVON.L", sector: "Industrials" }, // Avon Technologies
  { ticker: "BOY.L", sector: "Industrials" }, // Bodycote
  { ticker: "BREE.L", sector: "Industrials" }, // Breedon Group
  { ticker: "BYIT.L", sector: "Industrials" }, // Bytes Technology Group
  { ticker: "CHG.L", sector: "Industrials" }, // Chemring Group
  { ticker: "CKN.L", sector: "Industrials" }, // Clarkson
  { ticker: "COST.L", sector: "Industrials" }, // Costain Group
  { ticker: "DSCV.L", sector: "Industrials" }, // discoverIE
  { ticker: "FAN.L", sector: "Industrials" }, // Volution Group
  { ticker: "GDWN.L", sector: "Industrials" }, // Goodwin
  { ticker: "GEN.L", sector: "Industrials" }, // Genuit Group
  { ticker: "GFRD.L", sector: "Industrials" }, // Galliford Try
  { ticker: "GFTU.L", sector: "Industrials" }, // Grafton Group
  { ticker: "HAS.L", sector: "Industrials" }, // Hays
  { ticker: "HILS.L", sector: "Industrials" }, // Hill & Smith
  { ticker: "IWG.L", sector: "Industrials" }, // International Workplace Group
  { ticker: "JSG.L", sector: "Industrials" }, // Johnson Service Group
  { ticker: "KIE.L", sector: "Industrials" }, // Kier Group
  { ticker: "KLR.L", sector: "Industrials" }, // Keller Group
  { ticker: "MGAM.L", sector: "Industrials" }, // Morgan Advanced Materials
  { ticker: "MGNS.L", sector: "Industrials" }, // Morgan Sindall Group
  { ticker: "MTO.L", sector: "Industrials" }, // Mitie
  { ticker: "OXIG.L", sector: "Industrials" }, // Oxford Instruments
  { ticker: "PAGE.L", sector: "Industrials" }, // Michael Page
  { ticker: "QQ.L", sector: "Industrials" }, // Qinetiq
  { ticker: "RHIM.L", sector: "Industrials" }, // RHI Magnesita
  { ticker: "ROR.L", sector: "Industrials" }, // Rotork
  { ticker: "ROSE.L", sector: "Industrials" }, // Rosebank Industries
  { ticker: "RS1.L", sector: "Industrials" }, // RS Group
  { ticker: "RSW.L", sector: "Industrials" }, // Renishaw
  { ticker: "SRP.L", sector: "Industrials" }, // Serco
  { ticker: "TCAP.L", sector: "Industrials" }, // TP ICAP
  { ticker: "TPK.L", sector: "Industrials" }, // Travis Perkins
  { ticker: "TRN.L", sector: "Industrials" }, // Trainline
  { ticker: "VLX.L", sector: "Industrials" }, // Volex
  { ticker: "VSVS.L", sector: "Industrials" }, // Vesuvius
  { ticker: "XPP.L", sector: "Industrials" }, // XP Power
  { ticker: "ZIG.L", sector: "Industrials" }, // Zigup
  // ── Information Technology ──
  { ticker: "ALFA.L", sector: "Information Technology" }, // Alfa Financial Software
  { ticker: "DATA.L", sector: "Information Technology" }, // GlobalData
  { ticker: "GNS.L", sector: "Information Technology" }, // Genus
  { ticker: "KNOS.L", sector: "Information Technology" }, // Kainos
  { ticker: "NCC.L", sector: "Information Technology" }, // NCC Group
  { ticker: "OXB.L", sector: "Information Technology" }, // Oxford Biomedica
  { ticker: "PTEC.L", sector: "Information Technology" }, // Playtech
  { ticker: "RPI.L", sector: "Information Technology" }, // Raspberry Pi Holdings
  { ticker: "SCT.L", sector: "Information Technology" }, // Softcat
  { ticker: "SYNC.L", sector: "Information Technology" }, // Syncona
  { ticker: "TRST.L", sector: "Information Technology" }, // Trustpilot
  // ── Materials ──
  { ticker: "AMRQ.L", sector: "Materials" }, // Amaroq
  { ticker: "ELM.L", sector: "Materials" }, // Elementis
  { ticker: "HOC.L", sector: "Materials" }, // Hochschild Mining
  { ticker: "JMAT.L", sector: "Materials" }, // Johnson Matthey
  { ticker: "MNDI.L", sector: "Materials" }, // Mondi
  { ticker: "MNO.L", sector: "Materials" }, // Meridian Mining
  { ticker: "PAF.L", sector: "Materials" }, // Pan African Resources
  { ticker: "VCT.L", sector: "Materials" }, // Victrex
  // ── Real Estate ──
  { ticker: "BYG.L", sector: "Real Estate" }, // Big Yellow Group
  { ticker: "DLN.L", sector: "Real Estate" }, // Derwent London
  { ticker: "GPE.L", sector: "Real Estate" }, // Great Portland Estates
  { ticker: "GRI.L", sector: "Real Estate" }, // Grainger
  { ticker: "HMSO.L", sector: "Real Estate" }, // Hammerson
  { ticker: "PHP.L", sector: "Real Estate" }, // Primary Health Properties
  { ticker: "SAFE.L", sector: "Real Estate" }, // Safestore
  { ticker: "SHC.L", sector: "Real Estate" }, // Shaftesbury Capital
  { ticker: "SRE.L", sector: "Real Estate" }, // Sirius Real Estate
  { ticker: "SUPR.L", sector: "Real Estate" }, // Supermarket Income REIT
  { ticker: "SVS.L", sector: "Real Estate" }, // Savills
  { ticker: "THRL.L", sector: "Real Estate" }, // Target Healthcare REIT
  { ticker: "UTG.L", sector: "Real Estate" }, // Unite Group
  { ticker: "WKP.L", sector: "Real Estate" }, // Workspace Group
  // ── Utilities ──
  { ticker: "PNN.L", sector: "Utilities" }, // Pennon Group
  { ticker: "UKW.L", sector: "Utilities" }, // Greencoat UK Wind
];
