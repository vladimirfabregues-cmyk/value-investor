import type { ScreenableCompany } from "@/lib/screener/cac40";

// Russell Midcap constituents: the common-stock holdings of the iShares Russell Mid-Cap
// ETF (IWR) in its SEC Form N-PORT report for 30 September 2026. Each holding's CUSIP was
// matched to its trading symbol through the SEC's fails-to-deliver files (holdings with
// no US CUSIP through Yahoo's ISIN search). Sectors: GICS where an S&P list gives one,
// else the previous list's, else Yahoo's profile; Yahoo's sector takes precedence at
// screening time.
// Every ticker was checked on Yahoo Finance on 5 December 2026 and kept only if it
// had traded in the previous two weeks.
// Removed on 24 December 2026: Bio-Techne (TECH), AES (AES), taken over and delisted
// (SEC Form 8-K completing the acquisition and Form 25 filed 30 November to 2 December
// 2026).
export const RUSSELLMID_COMPANIES: ScreenableCompany[] = [
  // ── Communication Services ──
  { ticker: "CHTR", sector: "Communication Services" }, // Charter Communications, Inc.
  { ticker: "ECHO", sector: "Communication Services" }, // EchoStar Corp.
  { ticker: "FOX", sector: "Communication Services" }, // Fox Corp.
  { ticker: "FOXA", sector: "Communication Services" }, // Fox Corp.
  { ticker: "FWONA", sector: "Communication Services" }, // Liberty Media Corp.
  { ticker: "FWONK", sector: "Communication Services" }, // Liberty Media Corp.
  { ticker: "GSAT", sector: "Communication Services" }, // Globalstar, Inc.
  { ticker: "IRDM", sector: "Communication Services" }, // Iridium Communications, Inc.
  { ticker: "LBTYA", sector: "Communication Services" }, // Liberty Global Ltd.
  { ticker: "LBTYK", sector: "Communication Services" }, // Liberty Global Ltd.
  { ticker: "LLYVA", sector: "Communication Services" }, // Liberty Live Holdings, Inc.
  { ticker: "LLYVK", sector: "Communication Services" }, // Liberty Live Holdings, Inc.
  { ticker: "LYV", sector: "Communication Services" }, // Live Nation Entertainment, Inc.
  { ticker: "MSGK", sector: "Communication Services" }, // Madison Square Garden Sports Corp. (Yahoo: MSG Knickerbockers Corp.)
  { ticker: "MTCH", sector: "Communication Services" }, // Match Group, Inc.
  { ticker: "NWS", sector: "Communication Services" }, // News Corp.
  { ticker: "NWSA", sector: "Communication Services" }, // News Corp.
  { ticker: "NXST", sector: "Communication Services" }, // Nexstar Media Group, Inc.
  { ticker: "NYT", sector: "Communication Services" }, // New York Times Co. (The)
  { ticker: "OMC", sector: "Communication Services" }, // Omnicom Group, Inc.
  { ticker: "PINS", sector: "Communication Services" }, // Pinterest, Inc.
  { ticker: "PPLI", sector: "Communication Services" }, // People, Inc.
  { ticker: "RBLX", sector: "Communication Services" }, // ROBLOX Corp.
  { ticker: "RDDT", sector: "Communication Services" }, // Reddit, Inc.
  { ticker: "SIRI", sector: "Communication Services" }, // Sirius XM Holdings, Inc.
  { ticker: "TIGO", sector: "Communication Services" }, // Millicom International Cellular SA
  { ticker: "TKO", sector: "Communication Services" }, // TKO Group Holdings, Inc.
  { ticker: "TTD", sector: "Communication Services" }, // Trade Desk, Inc. (The)
  { ticker: "TTWO", sector: "Communication Services" }, // Take-Two Interactive Software, Inc.
  { ticker: "VSNT", sector: "Communication Services" }, // Versant Media Group, Inc.
  { ticker: "Z", sector: "Communication Services" }, // Zillow Group, Inc.
  { ticker: "ZG", sector: "Communication Services" }, // Zillow Group, Inc.
  // ── Consumer Discretionary ──
  { ticker: "AN", sector: "Consumer Discretionary" }, // AutoNation, Inc.
  { ticker: "APTV", sector: "Consumer Discretionary" }, // Aptiv plc
  { ticker: "ARMK", sector: "Consumer Discretionary" }, // Aramark
  { ticker: "AS", sector: "Consumer Discretionary" }, // Amer Sports, Inc.
  { ticker: "AUR", sector: "Consumer Discretionary" }, // Aurora Innovation, Inc.
  { ticker: "BBWI", sector: "Consumer Discretionary" }, // Bath & Body Works, Inc.
  { ticker: "BBY", sector: "Consumer Discretionary" }, // Best Buy Co., Inc.
  { ticker: "BC", sector: "Consumer Discretionary" }, // Brunswick Corp.
  { ticker: "BFAM", sector: "Consumer Discretionary" }, // Bright Horizons Family Solutions, Inc.
  { ticker: "BIRK", sector: "Consumer Discretionary" }, // Birkenstock Holding plc
  { ticker: "BROS", sector: "Consumer Discretionary" }, // Dutch Bros, Inc.
  { ticker: "BURL", sector: "Consumer Discretionary" }, // Burlington Stores, Inc.
  { ticker: "BWA", sector: "Consumer Discretionary" }, // BorgWarner, Inc.
  { ticker: "BYD", sector: "Consumer Discretionary" }, // Boyd Gaming Corp.
  { ticker: "CAVA", sector: "Consumer Discretionary" }, // Cava Group, Inc.
  { ticker: "CCL", sector: "Consumer Discretionary" }, // Carnival Corp. Ltd.
  { ticker: "CHDN", sector: "Consumer Discretionary" }, // Churchill Downs, Inc.
  { ticker: "CHH", sector: "Consumer Discretionary" }, // Choice Hotels International, Inc.
  { ticker: "CHWY", sector: "Consumer Discretionary" }, // Chewy, Inc.
  { ticker: "CMG", sector: "Consumer Discretionary" }, // Chipotle Mexican Grill, Inc.
  { ticker: "COLM", sector: "Consumer Discretionary" }, // Columbia Sportswear Co.
  { ticker: "CPNG", sector: "Consumer Discretionary" }, // Coupang, Inc.
  { ticker: "CROX", sector: "Consumer Discretionary" }, // Crocs, Inc.
  { ticker: "CZR", sector: "Consumer Discretionary" }, // Caesars Entertainment, Inc.
  { ticker: "DDS", sector: "Consumer Discretionary" }, // Dillard's, Inc.
  { ticker: "DECK", sector: "Consumer Discretionary" }, // Deckers Outdoor Corp.
  { ticker: "DHI", sector: "Consumer Discretionary" }, // DR Horton, Inc.
  { ticker: "DKNG", sector: "Consumer Discretionary" }, // DraftKings, Inc.
  { ticker: "DKS", sector: "Consumer Discretionary" }, // Dick's Sporting Goods, Inc.
  { ticker: "DPZ", sector: "Consumer Discretionary" }, // Domino's Pizza, Inc.
  { ticker: "DRI", sector: "Consumer Discretionary" }, // Darden Restaurants, Inc.
  { ticker: "DUOL", sector: "Consumer Discretionary" }, // Duolingo, Inc.
  { ticker: "EBAY", sector: "Consumer Discretionary" }, // eBay, Inc.
  { ticker: "ETSY", sector: "Consumer Discretionary" }, // Etsy, Inc.
  { ticker: "EXPE", sector: "Consumer Discretionary" }, // Expedia Group, Inc.
  { ticker: "F", sector: "Consumer Discretionary" }, // Ford Motor Co.
  { ticker: "FIVE", sector: "Consumer Discretionary" }, // Five Below, Inc.
  { ticker: "FLUT", sector: "Consumer Discretionary" }, // Flutter Entertainment plc
  { ticker: "FND", sector: "Consumer Discretionary" }, // Floor & Decor Holdings, Inc.
  { ticker: "GAP", sector: "Consumer Discretionary" }, // Gap, Inc. (The)
  { ticker: "GME", sector: "Consumer Discretionary" }, // GameStop Corp.
  { ticker: "GNTX", sector: "Consumer Discretionary" }, // Gentex Corp.
  { ticker: "GPC", sector: "Consumer Discretionary" }, // Genuine Parts Co.
  { ticker: "GRMN", sector: "Consumer Discretionary" }, // Garmin Ltd.
  { ticker: "H", sector: "Consumer Discretionary" }, // Hyatt Hotels Corp.
  { ticker: "HAS", sector: "Consumer Discretionary" }, // Hasbro, Inc.
  { ticker: "HRB", sector: "Consumer Discretionary" }, // H&R Block, Inc.
  { ticker: "JMKE", sector: "Consumer Discretionary" }, // Jersey Mike's Subs, Inc.
  { ticker: "KMX", sector: "Consumer Discretionary" }, // CarMax, Inc.
  { ticker: "LAD", sector: "Consumer Discretionary" }, // Lithia Motors, Inc.
  { ticker: "LEA", sector: "Consumer Discretionary" }, // Lear Corp.
  { ticker: "LEN", sector: "Consumer Discretionary" }, // Lennar Corp.
  { ticker: "LEN-B", sector: "Consumer Discretionary" }, // Lennar Corp.
  { ticker: "LKQ", sector: "Consumer Discretionary" }, // LKQ Corp.
  { ticker: "LOPE", sector: "Consumer Discretionary" }, // Grand Canyon Education, Inc.
  { ticker: "LULU", sector: "Consumer Discretionary" }, // Lululemon Athletica, Inc.
  { ticker: "LVS", sector: "Consumer Discretionary" }, // Las Vegas Sands Corp.
  { ticker: "M", sector: "Consumer Discretionary" }, // Macy's, Inc.
  { ticker: "MAT", sector: "Consumer Discretionary" }, // Mattel, Inc.
  { ticker: "MGM", sector: "Consumer Discretionary" }, // MGM Resorts International
  { ticker: "MHK", sector: "Consumer Discretionary" }, // Mohawk Industries, Inc.
  { ticker: "MTN", sector: "Consumer Discretionary" }, // Vail Resorts, Inc.
  { ticker: "MUSA", sector: "Consumer Discretionary" }, // Murphy USA, Inc.
  { ticker: "NCLH", sector: "Consumer Discretionary" }, // Norwegian Cruise Line Holdings Ltd.
  { ticker: "NVR", sector: "Consumer Discretionary" }, // NVR, Inc.
  { ticker: "OLLI", sector: "Consumer Discretionary" }, // Ollie's Bargain Outlet Holdings, Inc.
  { ticker: "ONON", sector: "Consumer Discretionary" }, // On Holding AG
  { ticker: "PAG", sector: "Consumer Discretionary" }, // Penske Automotive Group, Inc.
  { ticker: "PHM", sector: "Consumer Discretionary" }, // PulteGroup, Inc.
  { ticker: "PLNT", sector: "Consumer Discretionary" }, // Planet Fitness, Inc.
  { ticker: "PVH", sector: "Consumer Discretionary" }, // PVH Corp.
  { ticker: "QS", sector: "Consumer Discretionary" }, // QuantumScape Corp.
  { ticker: "QSR", sector: "Consumer Discretionary" }, // Restaurant Brands International, Inc.
  { ticker: "RCL", sector: "Consumer Discretionary" }, // Royal Caribbean Cruises Ltd.
  { ticker: "REYN", sector: "Consumer Discretionary" }, // Reynolds Consumer Products, Inc.
  { ticker: "RIVN", sector: "Consumer Discretionary" }, // Rivian Automotive, Inc.
  { ticker: "RL", sector: "Consumer Discretionary" }, // Ralph Lauren Corp.
  { ticker: "SCI", sector: "Consumer Discretionary" }, // Service Corp. International
  { ticker: "SGI", sector: "Consumer Discretionary" }, // Somnigroup International, Inc.
  { ticker: "SN", sector: "Consumer Discretionary" }, // SharkNinja, Inc.
  { ticker: "THO", sector: "Consumer Discretionary" }, // Thor Industries, Inc.
  { ticker: "TNL", sector: "Consumer Discretionary" }, // Travel + Leisure Co.
  { ticker: "TOL", sector: "Consumer Discretionary" }, // Toll Brothers, Inc.
  { ticker: "TPR", sector: "Consumer Discretionary" }, // Tapestry, Inc.
  { ticker: "TSCO", sector: "Consumer Discretionary" }, // Tractor Supply Co.
  { ticker: "TXRH", sector: "Consumer Discretionary" }, // Texas Roadhouse, Inc.
  { ticker: "ULTA", sector: "Consumer Discretionary" }, // Ulta Beauty, Inc.
  { ticker: "VFC", sector: "Consumer Discretionary" }, // VF Corp. (Yahoo: V.F. Corporation)
  { ticker: "VIK", sector: "Consumer Discretionary" }, // Viking Holdings Ltd.
  { ticker: "VVV", sector: "Consumer Discretionary" }, // Valvoline, Inc.
  { ticker: "W", sector: "Consumer Discretionary" }, // Wayfair, Inc.
  { ticker: "WH", sector: "Consumer Discretionary" }, // Wyndham Hotels & Resorts, Inc.
  { ticker: "WHR", sector: "Consumer Discretionary" }, // Whirlpool Corp.
  { ticker: "WING", sector: "Consumer Discretionary" }, // Wingstop, Inc.
  { ticker: "WSM", sector: "Consumer Discretionary" }, // Williams-Sonoma, Inc.
  { ticker: "WYNN", sector: "Consumer Discretionary" }, // Wynn Resorts Ltd.
  { ticker: "YETI", sector: "Consumer Discretionary" }, // YETI Holdings, Inc.
  { ticker: "YUM", sector: "Consumer Discretionary" }, // Yum! Brands, Inc.
  // ── Consumer Staples ──
  { ticker: "ACI", sector: "Consumer Staples" }, // Albertsons Cos., Inc.
  { ticker: "ADM", sector: "Consumer Staples" }, // Archer-Daniels-Midland Co.
  { ticker: "BF-A", sector: "Consumer Staples" }, // Brown-Forman Corp.
  { ticker: "BF-B", sector: "Consumer Staples" }, // Brown-Forman Corp.
  { ticker: "BG", sector: "Consumer Staples" }, // Bunge Global SA
  { ticker: "BJ", sector: "Consumer Staples" }, // BJ's Wholesale Club Holdings, Inc.
  { ticker: "CAG", sector: "Consumer Staples" }, // Conagra Brands, Inc.
  { ticker: "CART", sector: "Consumer Staples" }, // Maplebear, Inc.
  { ticker: "CASY", sector: "Consumer Staples" }, // Casey's General Stores, Inc.
  { ticker: "CELH", sector: "Consumer Staples" }, // Celsius Holdings, Inc.
  { ticker: "CHD", sector: "Consumer Staples" }, // Church & Dwight Co., Inc.
  { ticker: "CLX", sector: "Consumer Staples" }, // Clorox Co. (The)
  { ticker: "COKE", sector: "Consumer Staples" }, // Coca-Cola Consolidated, Inc.
  { ticker: "CPB", sector: "Consumer Staples" }, // Campbell's Co. (The)
  { ticker: "DAR", sector: "Consumer Staples" }, // Darling Ingredients, Inc.
  { ticker: "DG", sector: "Consumer Staples" }, // Dollar General Corp.
  { ticker: "DLTR", sector: "Consumer Staples" }, // Dollar Tree, Inc.
  { ticker: "EL", sector: "Consumer Staples" }, // Estee Lauder Cos., Inc. (The)
  { ticker: "ELF", sector: "Consumer Staples" }, // elf Beauty, Inc.
  { ticker: "FRPT", sector: "Consumer Staples" }, // Freshpet, Inc.
  { ticker: "GIS", sector: "Consumer Staples" }, // General Mills, Inc.
  { ticker: "HRL", sector: "Consumer Staples" }, // Hormel Foods Corp.
  { ticker: "HSY", sector: "Consumer Staples" }, // Hershey Co. (The)
  { ticker: "INGR", sector: "Consumer Staples" }, // Ingredion, Inc.
  { ticker: "JBS", sector: "Consumer Staples" }, // JBS NV
  { ticker: "KDP", sector: "Consumer Staples" }, // Keurig Dr Pepper, Inc.
  { ticker: "KHC", sector: "Consumer Staples" }, // Kraft Heinz Co. (The)
  { ticker: "KMB", sector: "Consumer Staples" }, // Kimberly-Clark Corp.
  { ticker: "KR", sector: "Consumer Staples" }, // Kroger Co. (The)
  { ticker: "LW", sector: "Consumer Staples" }, // Lamb Weston Holdings, Inc.
  { ticker: "MKC", sector: "Consumer Staples" }, // McCormick & Co., Inc.
  { ticker: "PFGC", sector: "Consumer Staples" }, // Performance Food Group Co.
  { ticker: "POST", sector: "Consumer Staples" }, // Post Holdings, Inc.
  { ticker: "PPC", sector: "Consumer Staples" }, // Pilgrim's Pride Corp.
  { ticker: "PRMB", sector: "Consumer Staples" }, // Primo Brands Corp.
  { ticker: "SFD", sector: "Consumer Staples" }, // Smithfield Foods, Inc.
  { ticker: "SFM", sector: "Consumer Staples" }, // Sprouts Farmers Market, Inc.
  { ticker: "SJM", sector: "Consumer Staples" }, // J M Smucker Co. (The)
  { ticker: "STZ", sector: "Consumer Staples" }, // Constellation Brands, Inc.
  { ticker: "SYY", sector: "Consumer Staples" }, // Sysco Corp.
  { ticker: "TAP", sector: "Consumer Staples" }, // Molson Coors Beverage Co.
  { ticker: "TSN", sector: "Consumer Staples" }, // Tyson Foods, Inc.
  { ticker: "USFD", sector: "Consumer Staples" }, // US Foods Holding Corp.
  // ── Energy ──
  { ticker: "AM", sector: "Energy" }, // Antero Midstream Corp.
  { ticker: "APA", sector: "Energy" }, // APA Corp.
  { ticker: "AR", sector: "Energy" }, // Antero Resources Corp.
  { ticker: "BKR", sector: "Energy" }, // Baker Hughes Co.
  { ticker: "CHRD", sector: "Energy" }, // Chord Energy Corp.
  { ticker: "DINO", sector: "Energy" }, // HF Sinclair Corp.
  { ticker: "DTM", sector: "Energy" }, // DT Midstream, Inc.
  { ticker: "DVN", sector: "Energy" }, // Devon Energy Corp.
  { ticker: "EQT", sector: "Energy" }, // EQT Corp.
  { ticker: "EXE", sector: "Energy" }, // Expand Energy Corp.
  { ticker: "FANG", sector: "Energy" }, // Diamondback Energy, Inc.
  { ticker: "FTI", sector: "Energy" }, // TechnipFMC plc
  { ticker: "HAL", sector: "Energy" }, // Halliburton Co.
  { ticker: "KMI", sector: "Energy" }, // Kinder Morgan, Inc.
  { ticker: "LNG", sector: "Energy" }, // Cheniere Energy, Inc.
  { ticker: "MPC", sector: "Energy" }, // Marathon Petroleum Corp.
  { ticker: "MTDR", sector: "Energy" }, // Matador Resources Co.
  { ticker: "NOV", sector: "Energy" }, // NOV, Inc.
  { ticker: "OKE", sector: "Energy" }, // ONEOK, Inc.
  { ticker: "OVV", sector: "Energy" }, // Ovintiv, Inc.
  { ticker: "OXY", sector: "Energy" }, // Occidental Petroleum Corp.
  { ticker: "PR", sector: "Energy" }, // Permian Resources Corp.
  { ticker: "PSX", sector: "Energy" }, // Phillips 66
  { ticker: "RRC", sector: "Energy" }, // Range Resources Corp.
  { ticker: "TPL", sector: "Energy" }, // Texas Pacific Land Corp.
  { ticker: "TRGP", sector: "Energy" }, // Targa Resources Corp.
  { ticker: "VNOM", sector: "Energy" }, // Viper Energy, Inc.
  { ticker: "WFRD", sector: "Energy" }, // Weatherford International plc
  // ── Financials ──
  { ticker: "ACGL", sector: "Financials" }, // Arch Capital Group Ltd.
  { ticker: "AFG", sector: "Financials" }, // American Financial Group, Inc.
  { ticker: "AFRM", sector: "Financials" }, // Affirm Holdings, Inc.
  { ticker: "AGNC", sector: "Financials" }, // AGNC Investment Corp.
  { ticker: "AGO", sector: "Financials" }, // Assured Guaranty Ltd.
  { ticker: "AIG", sector: "Financials" }, // American International Group, Inc.
  { ticker: "AIZ", sector: "Financials" }, // Assurant, Inc.
  { ticker: "ALL", sector: "Financials" }, // Allstate Corp. (The)
  { ticker: "ALLY", sector: "Financials" }, // Ally Financial, Inc.
  { ticker: "AMG", sector: "Financials" }, // Affiliated Managers Group, Inc.
  { ticker: "AMP", sector: "Financials" }, // Ameriprise Financial, Inc.
  { ticker: "ARES", sector: "Financials" }, // Ares Management Corp.
  { ticker: "AXS", sector: "Financials" }, // Axis Capital Holdings Ltd.
  { ticker: "BEN", sector: "Financials" }, // Franklin Templeton, Inc.
  { ticker: "BHF", sector: "Financials" }, // Brighthouse Financial, Inc.
  { ticker: "BMNR", sector: "Financials" }, // BitMine Immersion Technologies, Inc.
  { ticker: "BOKF", sector: "Financials" }, // BOK Financial Corp.
  { ticker: "BPOP", sector: "Financials" }, // Popular, Inc.
  { ticker: "BRO", sector: "Financials" }, // Brown & Brown, Inc.
  { ticker: "CACC", sector: "Financials" }, // Credit Acceptance Corp.
  { ticker: "CBC", sector: "Financials" }, // Central BanCo, Inc.
  { ticker: "CBOE", sector: "Financials" }, // CBOE Global Markets, Inc.
  { ticker: "CBSH", sector: "Financials" }, // Commerce Bancshares, Inc.
  { ticker: "CFG", sector: "Financials" }, // Citizens Financial Group, Inc.
  { ticker: "CFR", sector: "Financials" }, // Cullen/Frost Bankers, Inc.
  { ticker: "CG", sector: "Financials" }, // Carlyle Group, Inc. (The)
  { ticker: "CHYM", sector: "Financials" }, // Chime Financial, Inc.
  { ticker: "CINF", sector: "Financials" }, // Cincinnati Financial Corp.
  { ticker: "CNA", sector: "Financials" }, // CNA Financial Corp.
  { ticker: "COIN", sector: "Financials" }, // Coinbase Global, Inc.
  { ticker: "COLB", sector: "Financials" }, // Columbia Banking System, Inc.
  { ticker: "CPAY", sector: "Financials" }, // Corpay, Inc.
  { ticker: "CRBG", sector: "Financials" }, // Corebridge Financial, Inc.
  { ticker: "CRCL", sector: "Financials" }, // Circle Internet Group, Inc.
  { ticker: "EEFT", sector: "Financials" }, // Euronet Worldwide, Inc.
  { ticker: "EG", sector: "Financials" }, // Everest Group Ltd.
  { ticker: "EQH", sector: "Financials" }, // Equitable Holdings, Inc.
  { ticker: "EVR", sector: "Financials" }, // Evercore, Inc.
  { ticker: "EWBC", sector: "Financials" }, // East West Bancorp, Inc.
  { ticker: "FAF", sector: "Financials" }, // First American Financial Corp.
  { ticker: "FCNCA", sector: "Financials" }, // First Citizens BancShares, Inc.
  { ticker: "FDS", sector: "Financials" }, // FactSet Research Systems, Inc.
  { ticker: "FHB", sector: "Financials" }, // First Hawaiian, Inc.
  { ticker: "FHN", sector: "Financials" }, // First Horizon Corp.
  { ticker: "FIGR", sector: "Financials" }, // Figure Technology Solutions, Inc.
  { ticker: "FIS", sector: "Financials" }, // Fidelity National Information Services, Inc.
  { ticker: "FISV", sector: "Financials" }, // Fiserv, Inc.
  { ticker: "FITB", sector: "Financials" }, // Fifth Third Bancorp
  { ticker: "FNB", sector: "Financials" }, // FNB Corp. (Yahoo: F.N.B. Corporation)
  { ticker: "FNF", sector: "Financials" }, // Fidelity National Financial, Inc.
  { ticker: "FOUR", sector: "Financials" }, // Shift4 Payments, Inc.
  { ticker: "FRHC", sector: "Financials" }, // Freedom Holding Corp.
  { ticker: "GL", sector: "Financials" }, // Globe Life, Inc.
  { ticker: "GLXY", sector: "Financials" }, // Galaxy Digital, Inc.
  { ticker: "GPN", sector: "Financials" }, // Global Payments, Inc.
  { ticker: "HBAN", sector: "Financials" }, // Huntington Bancshares, Inc.
  { ticker: "HIG", sector: "Financials" }, // Hartford Insurance Group, Inc. (The)
  { ticker: "HLI", sector: "Financials" }, // Houlihan Lokey, Inc.
  { ticker: "HLNE", sector: "Financials" }, // Hamilton Lane, Inc.
  { ticker: "HOOD", sector: "Financials" }, // Robinhood Markets, Inc.
  { ticker: "IREN", sector: "Financials" }, // IREN Ltd.
  { ticker: "IVZ", sector: "Financials" }, // Invesco Ltd.
  { ticker: "JEF", sector: "Financials" }, // Jefferies Financial Group, Inc.
  { ticker: "JKHY", sector: "Financials" }, // Jack Henry & Associates, Inc.
  { ticker: "KEY", sector: "Financials" }, // KeyCorp
  { ticker: "KNSL", sector: "Financials" }, // Kinsale Capital Group, Inc.
  { ticker: "L", sector: "Financials" }, // Loews Corp.
  { ticker: "LAZ", sector: "Financials" }, // Lazard, Inc.
  { ticker: "LNC", sector: "Financials" }, // Lincoln National Corp.
  { ticker: "LPLA", sector: "Financials" }, // LPL Financial Holdings, Inc.
  { ticker: "MKL", sector: "Financials" }, // Markel Group, Inc.
  { ticker: "MKTX", sector: "Financials" }, // MarketAxess Holdings, Inc.
  { ticker: "MORN", sector: "Financials" }, // Morningstar, Inc.
  { ticker: "MSCI", sector: "Financials" }, // MSCI, Inc.
  { ticker: "MTB", sector: "Financials" }, // M&T Bank Corp.
  { ticker: "MTG", sector: "Financials" }, // MGIC Investment Corp.
  { ticker: "NDAQ", sector: "Financials" }, // Nasdaq, Inc.
  { ticker: "NLY", sector: "Financials" }, // Annaly Capital Management, Inc.
  { ticker: "NTRS", sector: "Financials" }, // Northern Trust Corp.
  { ticker: "OMF", sector: "Financials" }, // OneMain Holdings, Inc.
  { ticker: "ORI", sector: "Financials" }, // Old Republic International Corp.
  { ticker: "OWL", sector: "Financials" }, // Blue Owl Capital, Inc.
  { ticker: "OZK", sector: "Financials" }, // Bank OZK
  { ticker: "PB", sector: "Financials" }, // Prosperity Bancshares, Inc.
  { ticker: "PFG", sector: "Financials" }, // Principal Financial Group, Inc.
  { ticker: "PNFP", sector: "Financials" }, // Pinnacle Financial Partners, Inc.
  { ticker: "PRI", sector: "Financials" }, // Primerica, Inc.
  { ticker: "PRU", sector: "Financials" }, // Prudential Financial, Inc.
  { ticker: "PYPL", sector: "Financials" }, // PayPal Holdings, Inc.
  { ticker: "RF", sector: "Financials" }, // Regions Financial Corp.
  { ticker: "RGA", sector: "Financials" }, // Reinsurance Group of America, Inc.
  { ticker: "RJF", sector: "Financials" }, // Raymond James Financial, Inc.
  { ticker: "RKT", sector: "Financials" }, // Rocket Cos., Inc.
  { ticker: "RLI", sector: "Financials" }, // RLI Corp.
  { ticker: "RNR", sector: "Financials" }, // RenaissanceRe Holdings Ltd.
  { ticker: "RYAN", sector: "Financials" }, // Ryan Specialty Holdings, Inc.
  { ticker: "SEIC", sector: "Financials" }, // SEI Investments Co.
  { ticker: "SF", sector: "Financials" }, // Stifel Financial Corp.
  { ticker: "SLM", sector: "Financials" }, // SLM Corp.
  { ticker: "SOFI", sector: "Financials" }, // SoFi Technologies, Inc.
  { ticker: "SSB", sector: "Financials" }, // Southstate Bank Corp.
  { ticker: "STT", sector: "Financials" }, // State Street Corp.
  { ticker: "STWD", sector: "Financials" }, // Starwood Property Trust, Inc.
  { ticker: "SYF", sector: "Financials" }, // Synchrony Financial
  { ticker: "TFSL", sector: "Financials" }, // TFS Financial Corp.
  { ticker: "THG", sector: "Financials" }, // Hanover Insurance Group, Inc. (The)
  { ticker: "TOST", sector: "Financials" }, // Toast, Inc.
  { ticker: "TPG", sector: "Financials" }, // TPG, Inc.
  { ticker: "TROW", sector: "Financials" }, // T. Rowe Price Group, Inc.
  { ticker: "TW", sector: "Financials" }, // Tradeweb Markets, Inc.
  { ticker: "UNM", sector: "Financials" }, // Unum Group
  { ticker: "UWMC", sector: "Financials" }, // UWM Holdings Corp.
  { ticker: "VIRT", sector: "Financials" }, // Virtu Financial, Inc.
  { ticker: "VOYA", sector: "Financials" }, // Voya Financial, Inc.
  { ticker: "WAL", sector: "Financials" }, // Western Alliance Bancorp
  { ticker: "WEX", sector: "Financials" }, // WEX, Inc.
  { ticker: "WRB", sector: "Financials" }, // WR Berkley Corp.
  { ticker: "WTFC", sector: "Financials" }, // Wintrust Financial Corp.
  { ticker: "WTM", sector: "Financials" }, // White Mountains Insurance Group Ltd.
  { ticker: "WTW", sector: "Financials" }, // Willis Towers Watson plc
  { ticker: "WU", sector: "Financials" }, // Western Union Co. (The)
  { ticker: "XP", sector: "Financials" }, // XP, Inc.
  { ticker: "XYZ", sector: "Financials" }, // Block, Inc.
  { ticker: "ZION", sector: "Financials" }, // Zions Bancorp NA
  // ── Health Care ──
  { ticker: "A", sector: "Health Care" }, // Agilent Technologies, Inc.
  { ticker: "ALGN", sector: "Health Care" }, // Align Technology, Inc.
  { ticker: "ALNY", sector: "Health Care" }, // Alnylam Pharmaceuticals, Inc.
  { ticker: "ARWR", sector: "Health Care" }, // Arrowhead Pharmaceuticals, Inc.
  { ticker: "ASND", sector: "Health Care" }, // Ascendis Pharma A/S
  { ticker: "AVTR", sector: "Health Care" }, // Avantor, Inc.
  { ticker: "AXSM", sector: "Health Care" }, // Axsome Therapeutics, Inc.
  { ticker: "BAX", sector: "Health Care" }, // Baxter International, Inc.
  { ticker: "BBIO", sector: "Health Care" }, // Bridgebio Pharma, Inc.
  { ticker: "BDX", sector: "Health Care" }, // Becton Dickinson & Co.
  { ticker: "BIIB", sector: "Health Care" }, // Biogen, Inc.
  { ticker: "BIO", sector: "Health Care" }, // Bio-Rad Laboratories, Inc.
  { ticker: "BMRN", sector: "Health Care" }, // BioMarin Pharmaceutical, Inc.
  { ticker: "BRKR", sector: "Health Care" }, // Bruker Corp.
  { ticker: "CAH", sector: "Health Care" }, // Cardinal Health, Inc.
  { ticker: "CAI", sector: "Health Care" }, // Caris Life Sciences, Inc.
  { ticker: "CHE", sector: "Health Care" }, // Chemed Corp.
  { ticker: "CNC", sector: "Health Care" }, // Centene Corp.
  { ticker: "COO", sector: "Health Care" }, // Cooper Cos., Inc. (The)
  { ticker: "COR", sector: "Health Care" }, // Cencora, Inc.
  { ticker: "CORT", sector: "Health Care" }, // Corcept Therapeutics, Inc.
  { ticker: "CRL", sector: "Health Care" }, // Charles River Laboratories International, Inc.
  { ticker: "DGX", sector: "Health Care" }, // Quest Diagnostics, Inc.
  { ticker: "DOCS", sector: "Health Care" }, // Doximity, Inc.
  { ticker: "DVA", sector: "Health Care" }, // DaVita, Inc.
  { ticker: "DXCM", sector: "Health Care" }, // Dexcom, Inc.
  { ticker: "EHC", sector: "Health Care" }, // Encompass Health Corp.
  { ticker: "ELAN", sector: "Health Care" }, // Elanco Animal Health, Inc.
  { ticker: "ENSG", sector: "Health Care" }, // Ensign Group, Inc. (The)
  { ticker: "EW", sector: "Health Care" }, // Edwards Lifesciences Corp.
  { ticker: "EXEL", sector: "Health Care" }, // Exelixis, Inc.
  { ticker: "GEHC", sector: "Health Care" }, // GE HealthCare Technologies, Inc.
  { ticker: "GH", sector: "Health Care" }, // Guardant Health, Inc.
  { ticker: "GMED", sector: "Health Care" }, // Globus Medical, Inc.
  { ticker: "HALO", sector: "Health Care" }, // Halozyme Therapeutics, Inc.
  { ticker: "HSIC", sector: "Health Care" }, // Henry Schein, Inc.
  { ticker: "HUM", sector: "Health Care" }, // Humana, Inc.
  { ticker: "IDXX", sector: "Health Care" }, // IDEXX Laboratories, Inc.
  { ticker: "ILMN", sector: "Health Care" }, // Illumina, Inc.
  { ticker: "INCY", sector: "Health Care" }, // Incyte Corp.
  { ticker: "INSM", sector: "Health Care" }, // Insmed, Inc.
  { ticker: "IONS", sector: "Health Care" }, // Ionis Pharmaceuticals, Inc.
  { ticker: "IQV", sector: "Health Care" }, // IQVIA Holdings, Inc.
  { ticker: "JAZZ", sector: "Health Care" }, // Jazz Pharmaceuticals plc
  { ticker: "LH", sector: "Health Care" }, // Labcorp Holdings, Inc.
  { ticker: "MDGL", sector: "Health Care" }, // Madrigal Pharmaceuticals, Inc.
  { ticker: "MDLN", sector: "Health Care" }, // Medline, Inc.
  { ticker: "MEDP", sector: "Health Care" }, // Medpace Holdings, Inc.
  { ticker: "MOH", sector: "Health Care" }, // Molina Healthcare, Inc.
  { ticker: "MRNA", sector: "Health Care" }, // Moderna, Inc.
  { ticker: "MTD", sector: "Health Care" }, // Mettler-Toledo International, Inc.
  { ticker: "NBIX", sector: "Health Care" }, // Neurocrine Biosciences, Inc.
  { ticker: "NTRA", sector: "Health Care" }, // Natera, Inc.
  { ticker: "NVST", sector: "Health Care" }, // Envista Holdings Corp.
  { ticker: "OGN", sector: "Health Care" }, // Organon & Co.
  { ticker: "PEN", sector: "Health Care" }, // Penumbra, Inc.
  { ticker: "PODD", sector: "Health Care" }, // Insulet Corp.
  { ticker: "QGEN", sector: "Health Care" }, // QIAGEN NV
  { ticker: "RGEN", sector: "Health Care" }, // Repligen Corp.
  { ticker: "RMD", sector: "Health Care" }, // ResMed, Inc.
  { ticker: "ROIV", sector: "Health Care" }, // Roivant Sciences Ltd.
  { ticker: "RPRX", sector: "Health Care" }, // Royalty Pharma plc
  { ticker: "RVMD", sector: "Health Care" }, // Revolution Medicines, Inc.
  { ticker: "RVTY", sector: "Health Care" }, // Revvity, Inc.
  { ticker: "SHC", sector: "Health Care" }, // Sotera Health Co.
  { ticker: "SMMT", sector: "Health Care" }, // Summit Therapeutics, Inc.
  { ticker: "SOLV", sector: "Health Care" }, // Solventum Corp.
  { ticker: "STE", sector: "Health Care" }, // STERIS plc
  { ticker: "TEM", sector: "Health Care" }, // Tempus AI, Inc.
  { ticker: "TFX", sector: "Health Care" }, // Teleflex, Inc.
  { ticker: "THC", sector: "Health Care" }, // Tenet Healthcare Corp.
  { ticker: "UHS", sector: "Health Care" }, // Universal Health Services, Inc.
  { ticker: "UTHR", sector: "Health Care" }, // United Therapeutics Corp.
  { ticker: "VEEV", sector: "Health Care" }, // Veeva Systems, Inc.
  { ticker: "VKTX", sector: "Health Care" }, // Viking Therapeutics, Inc.
  { ticker: "VTRS", sector: "Health Care" }, // Viatris, Inc.
  { ticker: "WAT", sector: "Health Care" }, // Waters Corp.
  { ticker: "WST", sector: "Health Care" }, // West Pharmaceutical Services, Inc.
  { ticker: "ZBH", sector: "Health Care" }, // Zimmer Biomet Holdings, Inc.
  { ticker: "ZTS", sector: "Health Care" }, // Zoetis, Inc.
  // ── Industrials ──
  { ticker: "AAL", sector: "Industrials" }, // American Airlines Group, Inc.
  { ticker: "AAON", sector: "Industrials" }, // AAON, Inc.
  { ticker: "ACM", sector: "Industrials" }, // AECOM
  { ticker: "ADT", sector: "Industrials" }, // ADT, Inc.
  { ticker: "AGCO", sector: "Industrials" }, // AGCO Corp.
  { ticker: "AIT", sector: "Industrials" }, // Applied Industrial Technologies, Inc.
  { ticker: "ALK", sector: "Industrials" }, // Alaska Air Group, Inc.
  { ticker: "ALLE", sector: "Industrials" }, // Allegion plc
  { ticker: "ALSN", sector: "Industrials" }, // Allison Transmission Holdings, Inc.
  { ticker: "AME", sector: "Industrials" }, // AMETEK, Inc.
  { ticker: "AMTM", sector: "Industrials" }, // Amentum Holdings, Inc.
  { ticker: "AOS", sector: "Industrials" }, // A O Smith Corp.
  { ticker: "APG", sector: "Industrials" }, // API Group Corp.
  { ticker: "ATI", sector: "Industrials" }, // ATI, Inc.
  { ticker: "AVAV", sector: "Industrials" }, // AeroVironment, Inc.
  { ticker: "AWI", sector: "Industrials" }, // Armstrong World Industries, Inc.
  { ticker: "AXON", sector: "Industrials" }, // Axon Enterprise, Inc.
  { ticker: "AYI", sector: "Industrials" }, // Acuity, Inc.
  { ticker: "BAH", sector: "Industrials" }, // Booz Allen Hamilton Holding Corp.
  { ticker: "BLDR", sector: "Industrials" }, // Builders FirstSource, Inc.
  { ticker: "BR", sector: "Industrials" }, // Broadridge Financial Solutions, Inc.
  { ticker: "BWXT", sector: "Industrials" }, // BWX Technologies, Inc.
  { ticker: "CACI", sector: "Industrials" }, // CACI International, Inc.
  { ticker: "CAR", sector: "Industrials" }, // Avis Budget Group, Inc.
  { ticker: "CHRW", sector: "Industrials" }, // CH Robinson Worldwide, Inc.
  { ticker: "CLH", sector: "Industrials" }, // Clean Harbors, Inc.
  { ticker: "CNH", sector: "Industrials" }, // CNH Industrial NV
  { ticker: "CNM", sector: "Industrials" }, // Core & Main, Inc.
  { ticker: "CPRT", sector: "Industrials" }, // Copart, Inc.
  { ticker: "CR", sector: "Industrials" }, // Crane Co.
  { ticker: "CRS", sector: "Industrials" }, // Carpenter Technology Corp.
  { ticker: "CSL", sector: "Industrials" }, // Carlisle Cos., Inc.
  { ticker: "CW", sector: "Industrials" }, // Curtiss-Wright Corp.
  { ticker: "DAL", sector: "Industrials" }, // Delta Air Lines, Inc.
  { ticker: "DCI", sector: "Industrials" }, // Donaldson Co., Inc.
  { ticker: "DD", sector: "Industrials" }, // DuPont de Nemours, Inc.
  { ticker: "DOV", sector: "Industrials" }, // Dover Corp.
  { ticker: "DPC", sector: "Industrials" }, // DPC Holdings plc
  { ticker: "DRS", sector: "Industrials" }, // Leonardo DRS, Inc.
  { ticker: "DY", sector: "Industrials" }, // Dycom Industries, Inc.
  { ticker: "ECG", sector: "Industrials" }, // Everus Construction Group, Inc.
  { ticker: "EFX", sector: "Industrials" }, // Equifax, Inc.
  { ticker: "EME", sector: "Industrials" }, // EMCOR Group, Inc.
  { ticker: "ESAB", sector: "Industrials" }, // Esab Corp.
  { ticker: "EXLS", sector: "Industrials" }, // ExlService Holdings, Inc.
  { ticker: "EXPD", sector: "Industrials" }, // Expeditors International of Washington, Inc.
  { ticker: "FAST", sector: "Industrials" }, // Fastenal Co.
  { ticker: "FBIN", sector: "Industrials" }, // Fortune Brands Innovations, Inc.
  { ticker: "FCN", sector: "Industrials" }, // FTI Consulting, Inc.
  { ticker: "FDXF", sector: "Industrials" }, // Fedex Freight Holding Co., Inc.
  { ticker: "FERG", sector: "Industrials" }, // Ferguson Enterprises, Inc.
  { ticker: "FIX", sector: "Industrials" }, // Comfort Systems USA, Inc.
  { ticker: "FLS", sector: "Industrials" }, // Flowserve Corp.
  { ticker: "FPS", sector: "Industrials" }, // Forgent Power Solutions, Inc.
  { ticker: "FTAI", sector: "Industrials" }, // FTAI Aviation Ltd.
  { ticker: "FTV", sector: "Industrials" }, // Fortive Corp.
  { ticker: "G", sector: "Industrials" }, // Genpact Ltd.
  { ticker: "GFL", sector: "Industrials" }, // GFL Environmental, Inc.
  { ticker: "GGG", sector: "Industrials" }, // Graco, Inc.
  { ticker: "GNRC", sector: "Industrials" }, // Generac Holdings, Inc.
  { ticker: "GTES", sector: "Industrials" }, // Gates Industrial Corp. Ltd.
  { ticker: "GWW", sector: "Industrials" }, // WW Grainger, Inc.
  { ticker: "GXO", sector: "Industrials" }, // GXO Logistics, Inc.
  { ticker: "HAYW", sector: "Industrials" }, // Hayward Holdings, Inc.
  { ticker: "HEI", sector: "Industrials" }, // HEICO Corp.
  { ticker: "HEI-A", sector: "Industrials" }, // HEICO Corp.
  { ticker: "HII", sector: "Industrials" }, // Huntington Ingalls Industries, Inc.
  { ticker: "HUBB", sector: "Industrials" }, // Hubbell, Inc.
  { ticker: "HXL", sector: "Industrials" }, // Hexcel Corp.
  { ticker: "IESC", sector: "Industrials" }, // IES Holdings, Inc.
  { ticker: "IEX", sector: "Industrials" }, // IDEX Corp.
  { ticker: "INIO", sector: "Industrials" }, // Innio NV
  { ticker: "IR", sector: "Industrials" }, // Ingersoll Rand, Inc.
  { ticker: "ITT", sector: "Industrials" }, // ITT, Inc.
  { ticker: "J", sector: "Industrials" }, // Jacobs Solutions, Inc.
  { ticker: "JBHT", sector: "Industrials" }, // JB Hunt Transport Services, Inc.
  { ticker: "KBR", sector: "Industrials" }, // KBR, Inc.
  { ticker: "KEX", sector: "Industrials" }, // Kirby Corp.
  { ticker: "KNX", sector: "Industrials" }, // Knight-Swift Transportation Holdings, Inc.
  { ticker: "KRMN", sector: "Industrials" }, // Karman Holdings, Inc.
  { ticker: "KTOS", sector: "Industrials" }, // Kratos Defense & Security Solutions, Inc.
  { ticker: "LDOS", sector: "Industrials" }, // Leidos Holdings, Inc.
  { ticker: "LECO", sector: "Industrials" }, // Lincoln Electric Holdings, Inc.
  { ticker: "LHX", sector: "Industrials" }, // L3Harris Technologies, Inc.
  { ticker: "LII", sector: "Industrials" }, // Lennox International, Inc.
  { ticker: "LOAR", sector: "Industrials" }, // Loar Holdings, Inc.
  { ticker: "LPX", sector: "Industrials" }, // Louisiana-Pacific Corp.
  { ticker: "LSTR", sector: "Industrials" }, // Landstar System, Inc.
  { ticker: "LUV", sector: "Industrials" }, // Southwest Airlines Co.
  { ticker: "MAS", sector: "Industrials" }, // Masco Corp.
  { ticker: "MFP", sector: "Industrials" }, // Midera Food Processing, Inc.
  { ticker: "MIDD", sector: "Industrials" }, // Middleby Corp. (The)
  { ticker: "MLI", sector: "Industrials" }, // Mueller Industries, Inc.
  { ticker: "MOD", sector: "Industrials" }, // Modine Manufacturing Co. (Yahoo: Modexus Solutions, Inc.)
  { ticker: "MSA", sector: "Industrials" }, // MSA Safety, Inc.
  { ticker: "MSM", sector: "Industrials" }, // MSC Industrial Direct Co., Inc.
  { ticker: "MTZ", sector: "Industrials" }, // MasTec, Inc.
  { ticker: "NDSN", sector: "Industrials" }, // Nordson Corp.
  { ticker: "NVT", sector: "Industrials" }, // nVent Electric plc
  { ticker: "NXT", sector: "Industrials" }, // Nextpower, Inc.
  { ticker: "OC", sector: "Industrials" }, // Owens Corning
  { ticker: "ODFL", sector: "Industrials" }, // Old Dominion Freight Line, Inc.
  { ticker: "OSK", sector: "Industrials" }, // Oshkosh Corp.
  { ticker: "OTIS", sector: "Industrials" }, // Otis Worldwide Corp.
  { ticker: "PAYX", sector: "Industrials" }, // Paychex, Inc.
  { ticker: "PCTY", sector: "Industrials" }, // Paylocity Holding Corp.
  { ticker: "PL", sector: "Industrials" }, // Planet Labs PBC
  { ticker: "PNR", sector: "Industrials" }, // Pentair plc
  { ticker: "POOL", sector: "Industrials" }, // Pool Corp.
  { ticker: "POWL", sector: "Industrials" }, // Powell Industries, Inc.
  { ticker: "PRIM", sector: "Industrials" }, // Primoris Services Corp.
  { ticker: "PSN", sector: "Industrials" }, // Parsons Corp.
  { ticker: "QXO", sector: "Industrials" }, // QXO, Inc.
  { ticker: "R", sector: "Industrials" }, // Ryder System, Inc.
  { ticker: "RBA", sector: "Industrials" }, // RB Global, Inc.
  { ticker: "RBC", sector: "Industrials" }, // RBC Bearings, Inc.
  { ticker: "RHI", sector: "Industrials" }, // Robert Half, Inc.
  { ticker: "RKLB", sector: "Industrials" }, // Rocket Lab Corp.
  { ticker: "ROK", sector: "Industrials" }, // Rockwell Automation, Inc.
  { ticker: "ROL", sector: "Industrials" }, // Rollins, Inc.
  { ticker: "RRX", sector: "Industrials" }, // Regal Rexnord Corp.
  { ticker: "SAIA", sector: "Industrials" }, // Saia, Inc.
  { ticker: "SAIC", sector: "Industrials" }, // Science Applications International Corp.
  { ticker: "SARO", sector: "Industrials" }, // StandardAero, Inc.
  { ticker: "SEB", sector: "Industrials" }, // Seaboard Corp.
  { ticker: "SITE", sector: "Industrials" }, // SiteOne Landscape Supply, Inc.
  { ticker: "SNA", sector: "Industrials" }, // Snap-on, Inc.
  { ticker: "SNDR", sector: "Industrials" }, // Schneider National, Inc.
  { ticker: "SPXC", sector: "Industrials" }, // SPX Technologies, Inc.
  { ticker: "SSD", sector: "Industrials" }, // Simpson Manufacturing Co., Inc.
  { ticker: "ST", sector: "Industrials" }, // Sensata Technologies Holding plc
  { ticker: "STRL", sector: "Industrials" }, // Sterling Infrastructure, Inc.
  { ticker: "SUNB", sector: "Industrials" }, // Sunbelt Rentals Holdings, Inc.
  { ticker: "SWK", sector: "Industrials" }, // Stanley Black & Decker, Inc.
  { ticker: "TKR", sector: "Industrials" }, // Timken Co. (The)
  { ticker: "TREX", sector: "Industrials" }, // Trex Co., Inc.
  { ticker: "TRU", sector: "Industrials" }, // TransUnion
  { ticker: "TTC", sector: "Industrials" }, // Toro Co. (The)
  { ticker: "TTEK", sector: "Industrials" }, // Tetra Tech, Inc.
  { ticker: "TXT", sector: "Industrials" }, // Textron, Inc.
  { ticker: "UAL", sector: "Industrials" }, // United Airlines Holdings, Inc.
  { ticker: "UHAL", sector: "Industrials" }, // U-Haul Holding Co.
  { ticker: "UHAL-B", sector: "Industrials" }, // U-Haul Holding Co.
  { ticker: "ULS", sector: "Industrials" }, // UL Solutions, Inc.
  { ticker: "URI", sector: "Industrials" }, // United Rentals, Inc.
  { ticker: "VICR", sector: "Industrials" }, // Vicor Corp.
  { ticker: "VLTO", sector: "Industrials" }, // Veralto Corp.
  { ticker: "VMI", sector: "Industrials" }, // Valmont Industries, Inc.
  { ticker: "VRSK", sector: "Industrials" }, // Verisk Analytics, Inc.
  { ticker: "WAB", sector: "Industrials" }, // Westinghouse Air Brake Technologies Corp.
  { ticker: "WCC", sector: "Industrials" }, // WESCO International, Inc.
  { ticker: "WMS", sector: "Industrials" }, // Advanced Drainage Systems, Inc.
  { ticker: "WSC", sector: "Industrials" }, // WillScot Holdings Corp.
  { ticker: "WSO", sector: "Industrials" }, // Watsco, Inc.
  { ticker: "WTS", sector: "Industrials" }, // Watts Water Technologies, Inc.
  { ticker: "WWD", sector: "Industrials" }, // Woodward, Inc.
  { ticker: "XE", sector: "Industrials" }, // X-Energy, Inc.
  { ticker: "XPO", sector: "Industrials" }, // XPO, Inc.
  { ticker: "XYL", sector: "Industrials" }, // Xylem, Inc.
  // ── Information Technology ──
  { ticker: "AAOI", sector: "Information Technology" }, // Applied Optoelectronics, Inc.
  { ticker: "ADSK", sector: "Information Technology" }, // Autodesk, Inc.
  { ticker: "AEIS", sector: "Information Technology" }, // Advanced Energy Industries, Inc.
  { ticker: "AKAM", sector: "Information Technology" }, // Akamai Technologies, Inc.
  { ticker: "ALAB", sector: "Information Technology" }, // Astera Labs, Inc.
  { ticker: "ALGM", sector: "Information Technology" }, // Allegro MicroSystems, Inc.
  { ticker: "AMKR", sector: "Information Technology" }, // Amkor Technology, Inc.
  { ticker: "APLD", sector: "Information Technology" }, // Applied Digital Corp.
  { ticker: "APPF", sector: "Information Technology" }, // Appfolio, Inc.
  { ticker: "ARW", sector: "Information Technology" }, // Arrow Electronics, Inc.
  { ticker: "ASTS", sector: "Information Technology" }, // AST SpaceMobile, Inc.
  { ticker: "AVT", sector: "Information Technology" }, // Avnet, Inc.
  { ticker: "BILL", sector: "Information Technology" }, // BILL Holdings, Inc.
  { ticker: "BLSH", sector: "Information Technology" }, // Bullish
  { ticker: "BSY", sector: "Information Technology" }, // Bentley Systems, Inc.
  { ticker: "CCC", sector: "Information Technology" }, // CCC Intelligent Solutions Holdings, Inc.
  { ticker: "CDW", sector: "Information Technology" }, // CDW Corp.
  { ticker: "CGNX", sector: "Information Technology" }, // Cognex Corp.
  { ticker: "COHR", sector: "Information Technology" }, // Coherent Corp.
  { ticker: "CRDO", sector: "Information Technology" }, // Credo Technology Group Holding Ltd.
  { ticker: "CRUS", sector: "Information Technology" }, // Cirrus Logic, Inc.
  { ticker: "CRWV", sector: "Information Technology" }, // CoreWeave, Inc.
  { ticker: "CTSH", sector: "Information Technology" }, // Cognizant Technology Solutions Corp.
  { ticker: "DBX", sector: "Information Technology" }, // Dropbox, Inc.
  { ticker: "DDOG", sector: "Information Technology" }, // Datadog, Inc.
  { ticker: "DLB", sector: "Information Technology" }, // Dolby Laboratories, Inc.
  { ticker: "DOCN", sector: "Information Technology" }, // DigitalOcean Holdings, Inc.
  { ticker: "DOCU", sector: "Information Technology" }, // DocuSign, Inc.
  { ticker: "DOX", sector: "Information Technology" }, // Amdocs Ltd.
  { ticker: "DT", sector: "Information Technology" }, // Dynatrace, Inc.
  { ticker: "ENPH", sector: "Information Technology" }, // Enphase Energy, Inc.
  { ticker: "ENTG", sector: "Information Technology" }, // Entegris, Inc.
  { ticker: "EPAM", sector: "Information Technology" }, // EPAM Systems, Inc.
  { ticker: "ESTC", sector: "Information Technology" }, // Elastic NV
  { ticker: "FFIV", sector: "Information Technology" }, // F5, Inc.
  { ticker: "FICO", sector: "Information Technology" }, // Fair Isaac Corp.
  { ticker: "FIG", sector: "Information Technology" }, // Figma, Inc.
  { ticker: "FLEX", sector: "Information Technology" }, // Flex Ltd.
  { ticker: "FN", sector: "Information Technology" }, // Fabrinet
  { ticker: "FORM", sector: "Information Technology" }, // FormFactor, Inc.
  { ticker: "FSLR", sector: "Information Technology" }, // First Solar, Inc.
  { ticker: "GDDY", sector: "Information Technology" }, // GoDaddy, Inc.
  { ticker: "GEN", sector: "Information Technology" }, // Gen Digital, Inc.
  { ticker: "GFS", sector: "Information Technology" }, // GLOBALFOUNDRIES, Inc.
  { ticker: "GTLB", sector: "Information Technology" }, // Gitlab, Inc.
  { ticker: "GWRE", sector: "Information Technology" }, // Guidewire Software, Inc.
  { ticker: "HPE", sector: "Information Technology" }, // Hewlett Packard Enterprise Co.
  { ticker: "HPQ", sector: "Information Technology" }, // HP, Inc.
  { ticker: "HUBS", sector: "Information Technology" }, // HubSpot, Inc.
  { ticker: "INGM", sector: "Information Technology" }, // Ingram Micro Holding Corp.
  { ticker: "IONQ", sector: "Information Technology" }, // IonQ, Inc.
  { ticker: "IOT", sector: "Information Technology" }, // Samsara, Inc.
  { ticker: "IPGP", sector: "Information Technology" }, // IPG Photonics Corp.
  { ticker: "IT", sector: "Information Technology" }, // Gartner, Inc.
  { ticker: "JBL", sector: "Information Technology" }, // Jabil, Inc.
  { ticker: "KD", sector: "Information Technology" }, // Kyndryl Holdings, Inc.
  { ticker: "KEYS", sector: "Information Technology" }, // Keysight Technologies, Inc.
  { ticker: "KVYO", sector: "Information Technology" }, // Klaviyo, Inc.
  { ticker: "LFUS", sector: "Information Technology" }, // Littelfuse, Inc.
  { ticker: "LITE", sector: "Information Technology" }, // Lumentum Holdings, Inc.
  { ticker: "LSCC", sector: "Information Technology" }, // Lattice Semiconductor Corp.
  { ticker: "LYFT", sector: "Information Technology" }, // Lyft, Inc.
  { ticker: "MANH", sector: "Information Technology" }, // Manhattan Associates, Inc.
  { ticker: "MCHP", sector: "Information Technology" }, // Microchip Technology, Inc.
  { ticker: "MDB", sector: "Information Technology" }, // MongoDB, Inc.
  { ticker: "MKSI", sector: "Information Technology" }, // MKS, Inc.
  { ticker: "MTSI", sector: "Information Technology" }, // MACOM Technology Solutions Holdings, Inc.
  { ticker: "NET", sector: "Information Technology" }, // Cloudflare, Inc.
  { ticker: "NTAP", sector: "Information Technology" }, // NetApp, Inc.
  { ticker: "NTNX", sector: "Information Technology" }, // Nutanix, Inc.
  { ticker: "OKTA", sector: "Information Technology" }, // Okta, Inc.
  { ticker: "OLED", sector: "Information Technology" }, // Universal Display Corp.
  { ticker: "ON", sector: "Information Technology" }, // ON Semiconductor Corp.
  { ticker: "ONTO", sector: "Information Technology" }, // Onto Innovation, Inc.
  { ticker: "P", sector: "Information Technology" }, // Everpure, Inc.
  { ticker: "PATH", sector: "Information Technology" }, // UiPath, Inc.
  { ticker: "PAYC", sector: "Information Technology" }, // Paycom Software, Inc.
  { ticker: "PCOR", sector: "Information Technology" }, // Procore Technologies, Inc.
  { ticker: "PEGA", sector: "Information Technology" }, // Pegasystems, Inc.
  { ticker: "PTC", sector: "Information Technology" }, // PTC, Inc.
  { ticker: "Q", sector: "Information Technology" }, // Qnity Electronics, Inc.
  { ticker: "QNT", sector: "Information Technology" }, // Quantinuum, Inc.
  { ticker: "RAL", sector: "Information Technology" }, // Ralliant Corp.
  { ticker: "RBRK", sector: "Information Technology" }, // Rubrik, Inc.
  { ticker: "RMBS", sector: "Information Technology" }, // Rambus, Inc.
  { ticker: "RNG", sector: "Information Technology" }, // RingCentral, Inc.
  { ticker: "ROP", sector: "Information Technology" }, // Roper Technologies, Inc.
  { ticker: "S", sector: "Information Technology" }, // SentinelOne, Inc.
  { ticker: "SAIL", sector: "Information Technology" }, // SailPoint, Inc.
  { ticker: "SANM", sector: "Information Technology" }, // Sanmina Corp.
  { ticker: "SITM", sector: "Information Technology" }, // SiTime Corp.
  { ticker: "SMCI", sector: "Information Technology" }, // Super Micro Computer, Inc.
  { ticker: "SMTC", sector: "Information Technology" }, // Semtech Corp.
  { ticker: "SNOW", sector: "Information Technology" }, // Snowflake, Inc.
  { ticker: "SNX", sector: "Information Technology" }, // TD SYNNEX Corp.
  { ticker: "SSNC", sector: "Information Technology" }, // SS&C Technologies Holdings, Inc.
  { ticker: "SWKS", sector: "Information Technology" }, // Skyworks Solutions, Inc.
  { ticker: "TDY", sector: "Information Technology" }, // Teledyne Technologies, Inc.
  { ticker: "TEAM", sector: "Information Technology" }, // Atlassian Corp.
  { ticker: "TER", sector: "Information Technology" }, // Teradyne, Inc.
  { ticker: "TRMB", sector: "Information Technology" }, // Trimble, Inc.
  { ticker: "TTMI", sector: "Information Technology" }, // TTM Technologies, Inc.
  { ticker: "TWLO", sector: "Information Technology" }, // Twilio, Inc.
  { ticker: "TYL", sector: "Information Technology" }, // Tyler Technologies, Inc.
  { ticker: "U", sector: "Information Technology" }, // Unity Software, Inc.
  { ticker: "UI", sector: "Information Technology" }, // Ubiquiti, Inc.
  { ticker: "VIAV", sector: "Information Technology" }, // Viavi Solutions, Inc.
  { ticker: "VNT", sector: "Information Technology" }, // Vontier Corp.
  { ticker: "VRSN", sector: "Information Technology" }, // VeriSign, Inc.
  { ticker: "WDAY", sector: "Information Technology" }, // Workday, Inc.
  { ticker: "WULF", sector: "Information Technology" }, // Terawulf, Inc.
  { ticker: "ZBRA", sector: "Information Technology" }, // Zebra Technologies Corp.
  { ticker: "ZM", sector: "Information Technology" }, // Zoom Communications, Inc.
  { ticker: "ZS", sector: "Information Technology" }, // Zscaler, Inc.
  // ── Materials ──
  { ticker: "AA", sector: "Materials" }, // Alcoa Corp.
  { ticker: "ALB", sector: "Materials" }, // Albemarle Corp.
  { ticker: "ALM", sector: "Materials" }, // Almonty Industries, Inc.
  { ticker: "AMCR", sector: "Materials" }, // Amcor plc
  { ticker: "ATR", sector: "Materials" }, // AptarGroup, Inc.
  { ticker: "AU", sector: "Materials" }, // Anglogold Ashanti plc
  { ticker: "AUGO", sector: "Materials" }, // Aura Minerals, Inc.
  { ticker: "AVY", sector: "Materials" }, // Avery Dennison Corp.
  { ticker: "AXTA", sector: "Materials" }, // Axalta Coating Systems Ltd.
  { ticker: "BALL", sector: "Materials" }, // Ball Corp.
  { ticker: "CCK", sector: "Materials" }, // Crown Holdings, Inc.
  { ticker: "CDE", sector: "Materials" }, // Coeur Mining, Inc.
  { ticker: "CE", sector: "Materials" }, // Celanese Corp.
  { ticker: "CF", sector: "Materials" }, // CF Industries Holdings, Inc.
  { ticker: "CLF", sector: "Materials" }, // Cleveland-Cliffs, Inc.
  { ticker: "CTVA", sector: "Materials" }, // Corteva, Inc.
  { ticker: "DOW", sector: "Materials" }, // Dow, Inc.
  { ticker: "EMN", sector: "Materials" }, // Eastman Chemical Co.
  { ticker: "ESI", sector: "Materials" }, // Element Solutions, Inc.
  { ticker: "EXP", sector: "Materials" }, // Eagle Materials, Inc.
  { ticker: "GPK", sector: "Materials" }, // Graphic Packaging Holding Co.
  { ticker: "HL", sector: "Materials" }, // Hecla Mining Co.
  { ticker: "IFF", sector: "Materials" }, // International Flavors & Fragrances, Inc.
  { ticker: "IP", sector: "Materials" }, // International Paper Co.
  { ticker: "JHX", sector: "Materials" }, // James Hardie Industries plc
  { ticker: "LYB", sector: "Materials" }, // LyondellBasell Industries NV
  { ticker: "MLM", sector: "Materials" }, // Martin Marietta Materials, Inc.
  { ticker: "MOS", sector: "Materials" }, // Mosaic Co. (The)
  { ticker: "MP", sector: "Materials" }, // MP Materials Corp.
  { ticker: "NEU", sector: "Materials" }, // NewMarket Corp.
  { ticker: "NUE", sector: "Materials" }, // Nucor Corp.
  { ticker: "OLN", sector: "Materials" }, // Olin Corp.
  { ticker: "PKG", sector: "Materials" }, // Packaging Corp. of America
  { ticker: "PPG", sector: "Materials" }, // PPG Industries, Inc.
  { ticker: "RGLD", sector: "Materials" }, // Royal Gold, Inc.
  { ticker: "RPM", sector: "Materials" }, // RPM International, Inc.
  { ticker: "RS", sector: "Materials" }, // Reliance, Inc.
  { ticker: "SLGN", sector: "Materials" }, // Silgan Holdings, Inc.
  { ticker: "SMG", sector: "Materials" }, // Scotts Miracle-Gro Co. (The)
  { ticker: "SOLS", sector: "Materials" }, // Solstice Advanced Materials, Inc.
  { ticker: "SON", sector: "Materials" }, // Sonoco Products Co.
  { ticker: "STLD", sector: "Materials" }, // Steel Dynamics, Inc.
  { ticker: "SW", sector: "Materials" }, // Smurfit WestRock plc
  { ticker: "VMC", sector: "Materials" }, // Vulcan Materials Co.
  { ticker: "WLK", sector: "Materials" }, // Westlake Corp.
  // ── Real Estate ──
  { ticker: "ADC", sector: "Real Estate" }, // Agree Realty Corp.
  { ticker: "AHR", sector: "Real Estate" }, // American Healthcare REIT, Inc.
  { ticker: "AMH", sector: "Real Estate" }, // American Homes 4 Rent
  { ticker: "ARE", sector: "Real Estate" }, // Alexandria Real Estate Equities, Inc.
  { ticker: "BRX", sector: "Real Estate" }, // Brixmor Property Group, Inc.
  { ticker: "BXP", sector: "Real Estate" }, // BXP, Inc.
  { ticker: "CBRE", sector: "Real Estate" }, // CBRE Group, Inc.
  { ticker: "CCI", sector: "Real Estate" }, // Crown Castle, Inc.
  { ticker: "COLD", sector: "Real Estate" }, // Americold Realty Trust, Inc.
  { ticker: "CPT", sector: "Real Estate" }, // Camden Property Trust
  { ticker: "CSGP", sector: "Real Estate" }, // CoStar Group, Inc.
  { ticker: "CUBE", sector: "Real Estate" }, // CubeSmart
  { ticker: "CUZ", sector: "Real Estate" }, // Cousins Properties, Inc.
  { ticker: "DLR", sector: "Real Estate" }, // Digital Realty Trust, Inc.
  { ticker: "DOC", sector: "Real Estate" }, // Healthpeak Properties, Inc.
  { ticker: "EGP", sector: "Real Estate" }, // EastGroup Properties, Inc.
  { ticker: "ELS", sector: "Real Estate" }, // Equity LifeStyle Properties, Inc.
  { ticker: "EPR", sector: "Real Estate" }, // EPR Properties
  { ticker: "ESS", sector: "Real Estate" }, // Essex Property Trust, Inc.
  { ticker: "EXR", sector: "Real Estate" }, // Extra Space Storage, Inc.
  { ticker: "FR", sector: "Real Estate" }, // First Industrial Realty Trust, Inc.
  { ticker: "FRMI", sector: "Real Estate" }, // Fermi, Inc.
  { ticker: "FRT", sector: "Real Estate" }, // Federal Realty Investment Trust
  { ticker: "GLPI", sector: "Real Estate" }, // Gaming & Leisure Properties, Inc.
  { ticker: "HHH", sector: "Real Estate" }, // Howard Hughes Holdings, Inc.
  { ticker: "HR", sector: "Real Estate" }, // Healthcare Realty Trust, Inc.
  { ticker: "HST", sector: "Real Estate" }, // Host Hotels & Resorts, Inc.
  { ticker: "INVH", sector: "Real Estate" }, // Invitation Homes, Inc.
  { ticker: "IRM", sector: "Real Estate" }, // Iron Mountain, Inc.
  { ticker: "JAN", sector: "Real Estate" }, // Janus Living, Inc.
  { ticker: "JLL", sector: "Real Estate" }, // Jones Lang LaSalle, Inc.
  { ticker: "KIM", sector: "Real Estate" }, // Kimco Realty Corp.
  { ticker: "KRC", sector: "Real Estate" }, // Kilroy Realty Corp.
  { ticker: "LAMR", sector: "Real Estate" }, // Lamar Advertising Co.
  { ticker: "LINE", sector: "Real Estate" }, // Lineage, Inc.
  { ticker: "MAA", sector: "Real Estate" }, // Mid-America Apartment Communities, Inc.
  { ticker: "MPT", sector: "Real Estate" }, // Medical Properties Trust, Inc.
  { ticker: "MRP", sector: "Real Estate" }, // Millrose Properties, Inc.
  { ticker: "NNN", sector: "Real Estate" }, // NNN REIT, Inc.
  { ticker: "O", sector: "Real Estate" }, // Realty Income Corp.
  { ticker: "OHI", sector: "Real Estate" }, // Omega Healthcare Investors, Inc.
  { ticker: "REG", sector: "Real Estate" }, // Regency Centers Corp.
  { ticker: "REXR", sector: "Real Estate" }, // Rexford Industrial Realty, Inc.
  { ticker: "RITM", sector: "Real Estate" }, // Rithm Capital Corp.
  { ticker: "RYN", sector: "Real Estate" }, // Rayonier, Inc.
  { ticker: "SBAC", sector: "Real Estate" }, // SBA Communications Corp.
  { ticker: "SPG", sector: "Real Estate" }, // Simon Property Group, Inc.
  { ticker: "STAG", sector: "Real Estate" }, // STAG Industrial, Inc.
  { ticker: "SUI", sector: "Real Estate" }, // Sun Communities, Inc.
  { ticker: "UDR", sector: "Real Estate" }, // UDR, Inc.
  { ticker: "VICI", sector: "Real Estate" }, // VICI Properties, Inc.
  { ticker: "VMRK", sector: "Real Estate" }, // Vivmark Residential
  { ticker: "VNO", sector: "Real Estate" }, // Vornado Realty Trust
  { ticker: "VTR", sector: "Real Estate" }, // Ventas, Inc.
  { ticker: "WPC", sector: "Real Estate" }, // WP Carey, Inc.
  { ticker: "WY", sector: "Real Estate" }, // Weyerhaeuser Co.
  // ── Utilities ──
  { ticker: "AEE", sector: "Utilities" }, // Ameren Corp.
  { ticker: "ATO", sector: "Utilities" }, // Atmos Energy Corp.
  { ticker: "AWK", sector: "Utilities" }, // American Water Works Co., Inc.
  { ticker: "BEPC", sector: "Utilities" }, // Brookfield Renewable Corp.
  { ticker: "CMS", sector: "Utilities" }, // CMS Energy Corp.
  { ticker: "CNP", sector: "Utilities" }, // CenterPoint Energy, Inc.
  { ticker: "CWEN", sector: "Utilities" }, // Clearway Energy, Inc.
  { ticker: "DTE", sector: "Utilities" }, // DTE Energy Co.
  { ticker: "ED", sector: "Utilities" }, // Consolidated Edison, Inc.
  { ticker: "EIX", sector: "Utilities" }, // Edison International
  { ticker: "ES", sector: "Utilities" }, // Eversource Energy
  { ticker: "ETR", sector: "Utilities" }, // Entergy Corp.
  { ticker: "EVRG", sector: "Utilities" }, // Evergy, Inc.
  { ticker: "EXC", sector: "Utilities" }, // Exelon Corp.
  { ticker: "FE", sector: "Utilities" }, // FirstEnergy Corp.
  { ticker: "FRVO", sector: "Utilities" }, // Fervo Energy Co.
  { ticker: "IDA", sector: "Utilities" }, // IDACORP, Inc.
  { ticker: "LNT", sector: "Utilities" }, // Alliant Energy Corp.
  { ticker: "MDU", sector: "Utilities" }, // MDU Resources Group, Inc.
  { ticker: "MWH", sector: "Utilities" }, // Solv Energy, Inc.
  { ticker: "NFG", sector: "Utilities" }, // National Fuel Gas Co.
  { ticker: "NI", sector: "Utilities" }, // NiSource, Inc.
  { ticker: "NRG", sector: "Utilities" }, // NRG Energy, Inc.
  { ticker: "OGE", sector: "Utilities" }, // OGE Energy Corp.
  { ticker: "OKLO", sector: "Utilities" }, // Oklo, Inc.
  { ticker: "PCG", sector: "Utilities" }, // PG&E Corp.
  { ticker: "PEG", sector: "Utilities" }, // Public Service Enterprise Group, Inc.
  { ticker: "PNW", sector: "Utilities" }, // Pinnacle West Capital Corp.
  { ticker: "PPL", sector: "Utilities" }, // PPL Corp.
  { ticker: "TLN", sector: "Utilities" }, // Talen Energy Corp.
  { ticker: "UGI", sector: "Utilities" }, // UGI Corp.
  { ticker: "VST", sector: "Utilities" }, // Vistra Corp.
  { ticker: "WEC", sector: "Utilities" }, // WEC Energy Group, Inc.
  { ticker: "WTRG", sector: "Utilities" }, // Essential Utilities, Inc.
  { ticker: "XEL", sector: "Utilities" }, // Xcel Energy, Inc.
  // ── Unknown ──
  { ticker: "NIQ", sector: "Unknown" }, // NIQ Global Intelligence plc
];
