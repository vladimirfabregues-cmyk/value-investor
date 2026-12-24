import type { ScreenableCompany } from "@/lib/screener/cac40";

// S&P MidCap 400 constituents from Wikipedia's "List of S&P 400 companies" (read
// 5 December 2026), with their GICS sectors. Class shares use Yahoo's dash form (MOG-A).
// Every ticker was checked on Yahoo Finance on 5 December 2026 and kept only if it
// had traded in the previous two weeks.
// Removed on 24 December 2026: Valaris (VAL), taken over and delisted (SEC Form 8-K
// completing the acquisition and Form 25 filed 30 November to 2 December 2026).
export const SP400_COMPANIES: ScreenableCompany[] = [
  // ── Communication Services ──
  { ticker: "NXST", sector: "Communication Services" }, // Nexstar Media Group
  { ticker: "NYT", sector: "Communication Services" }, // New York Times Company
  { ticker: "PINS", sector: "Communication Services" }, // Pinterest
  { ticker: "SIRI", sector: "Communication Services" }, // SiriusXM
  { ticker: "WMG", sector: "Communication Services" }, // Warner Music Group
  // ── Consumer Discretionary ──
  { ticker: "ALV", sector: "Consumer Discretionary" }, // Autoliv
  { ticker: "AN", sector: "Consumer Discretionary" }, // AutoNation
  { ticker: "ANF", sector: "Consumer Discretionary" }, // Abercrombie & Fitch
  { ticker: "ARMK", sector: "Consumer Discretionary" }, // Aramark
  { ticker: "BBWI", sector: "Consumer Discretionary" }, // Bath & Body Works, Inc.
  { ticker: "BC", sector: "Consumer Discretionary" }, // Brunswick
  { ticker: "BROS", sector: "Consumer Discretionary" }, // Dutch Bros Inc.
  { ticker: "BURL", sector: "Consumer Discretionary" }, // Burlington Stores
  { ticker: "BWA", sector: "Consumer Discretionary" }, // BorgWarner
  { ticker: "BYD", sector: "Consumer Discretionary" }, // Boyd Gaming
  { ticker: "CAVA", sector: "Consumer Discretionary" }, // Cava Group
  { ticker: "CHDN", sector: "Consumer Discretionary" }, // Churchill Downs Inc.
  { ticker: "CHH", sector: "Consumer Discretionary" }, // Choice Hotels
  { ticker: "CHWY", sector: "Consumer Discretionary" }, // Chewy
  { ticker: "COLM", sector: "Consumer Discretionary" }, // Columbia Sportswear
  { ticker: "CROX", sector: "Consumer Discretionary" }, // Crocs
  { ticker: "DKS", sector: "Consumer Discretionary" }, // Dick's Sporting Goods
  { ticker: "DUOL", sector: "Consumer Discretionary" }, // Duolingo
  { ticker: "EAT", sector: "Consumer Discretionary" }, // Brinker International
  { ticker: "FIVE", sector: "Consumer Discretionary" }, // Five Below
  { ticker: "FND", sector: "Consumer Discretionary" }, // Floor & Decor
  { ticker: "GAP", sector: "Consumer Discretionary" }, // Gap Inc.
  { ticker: "GHC", sector: "Consumer Discretionary" }, // Graham Holdings
  { ticker: "GME", sector: "Consumer Discretionary" }, // GameStop
  { ticker: "GNTX", sector: "Consumer Discretionary" }, // Gentex
  { ticker: "H", sector: "Consumer Discretionary" }, // Hyatt
  { ticker: "HGV", sector: "Consumer Discretionary" }, // Hilton Grand Vacations
  { ticker: "HOG", sector: "Consumer Discretionary" }, // Harley-Davidson
  { ticker: "HRB", sector: "Consumer Discretionary" }, // H&R Block
  { ticker: "KBH", sector: "Consumer Discretionary" }, // KB Home
  { ticker: "LAD", sector: "Consumer Discretionary" }, // Lithia Motors
  { ticker: "LEA", sector: "Consumer Discretionary" }, // Lear
  { ticker: "LOPE", sector: "Consumer Discretionary" }, // Grand Canyon Education
  { ticker: "M", sector: "Consumer Discretionary" }, // Macy's
  { ticker: "MAT", sector: "Consumer Discretionary" }, // Mattel
  { ticker: "MTN", sector: "Consumer Discretionary" }, // Vail Resorts
  { ticker: "MUSA", sector: "Consumer Discretionary" }, // Murphy USA
  { ticker: "OLLI", sector: "Consumer Discretionary" }, // Ollie's Bargain Outlet
  { ticker: "PAG", sector: "Consumer Discretionary" }, // Penske Automotive Group
  { ticker: "PII", sector: "Consumer Discretionary" }, // Polaris
  { ticker: "PLNT", sector: "Consumer Discretionary" }, // Planet Fitness
  { ticker: "PVH", sector: "Consumer Discretionary" }, // PVH Corp.
  { ticker: "RH", sector: "Consumer Discretionary" }, // RH
  { ticker: "SCI", sector: "Consumer Discretionary" }, // Service Corp Intl
  { ticker: "SGI", sector: "Consumer Discretionary" }, // Somnigroup International
  { ticker: "SN", sector: "Consumer Discretionary" }, // SharkNinja
  { ticker: "THO", sector: "Consumer Discretionary" }, // Thor Industries
  { ticker: "TNL", sector: "Consumer Discretionary" }, // Travel + Leisure Co.
  { ticker: "TOL", sector: "Consumer Discretionary" }, // Toll Brothers
  { ticker: "TXRH", sector: "Consumer Discretionary" }, // Texas Roadhouse
  { ticker: "VC", sector: "Consumer Discretionary" }, // Visteon
  { ticker: "VFC", sector: "Consumer Discretionary" }, // VF Corporation (Yahoo: V.F. Corporation)
  { ticker: "VVV", sector: "Consumer Discretionary" }, // Valvoline
  { ticker: "WH", sector: "Consumer Discretionary" }, // Wyndham Hotels & Resorts
  { ticker: "WHR", sector: "Consumer Discretionary" }, // Whirlpool Corporation
  { ticker: "WING", sector: "Consumer Discretionary" }, // Wingstop
  { ticker: "YETI", sector: "Consumer Discretionary" }, // Yeti Holdings
  // ── Consumer Staples ──
  { ticker: "ACI", sector: "Consumer Staples" }, // Albertsons
  { ticker: "BJ", sector: "Consumer Staples" }, // BJ's Wholesale Club
  { ticker: "CART", sector: "Consumer Staples" }, // Maplebear Inc.
  { ticker: "CELH", sector: "Consumer Staples" }, // Celsius Holdings
  { ticker: "COKE", sector: "Consumer Staples" }, // Coca-Cola Consolidated
  { ticker: "DAR", sector: "Consumer Staples" }, // Darling Ingredients
  { ticker: "ELF", sector: "Consumer Staples" }, // e.l.f. Beauty
  { ticker: "INGR", sector: "Consumer Staples" }, // Ingredion
  { ticker: "MZTI", sector: "Consumer Staples" }, // The Marzetti Company
  { ticker: "PFGC", sector: "Consumer Staples" }, // Performance Food Group
  { ticker: "POST", sector: "Consumer Staples" }, // Post Holdings
  { ticker: "PPC", sector: "Consumer Staples" }, // Pilgrim's Pride
  { ticker: "SFM", sector: "Consumer Staples" }, // Sprouts Farmers Market
  { ticker: "USFD", sector: "Consumer Staples" }, // US Foods
  // ── Energy ──
  { ticker: "AM", sector: "Energy" }, // Antero Midstream
  { ticker: "AR", sector: "Energy" }, // Antero Resources
  { ticker: "CHRD", sector: "Energy" }, // Chord Energy
  { ticker: "CNX", sector: "Energy" }, // CNX Resources
  { ticker: "DINO", sector: "Energy" }, // HF Sinclair
  { ticker: "DTM", sector: "Energy" }, // DT Midstream
  { ticker: "FTI", sector: "Energy" }, // TechnipFMC
  { ticker: "MTDR", sector: "Energy" }, // Matador Resources
  { ticker: "MUR", sector: "Energy" }, // Murphy Oil
  { ticker: "NOV", sector: "Energy" }, // NOV Inc.
  { ticker: "OVV", sector: "Energy" }, // Ovintiv
  { ticker: "PBF", sector: "Energy" }, // PBF Energy
  { ticker: "PR", sector: "Energy" }, // Permian Resources
  { ticker: "RRC", sector: "Energy" }, // Range Resources
  { ticker: "VNOM", sector: "Energy" }, // Viper Energy
  { ticker: "WFRD", sector: "Energy" }, // Weatherford International
  // ── Financials ──
  { ticker: "AFG", sector: "Financials" }, // American Financial Group
  { ticker: "AGNC", sector: "Financials" }, // AGNC Investment
  { ticker: "ALLY", sector: "Financials" }, // Ally Financial
  { ticker: "AMG", sector: "Financials" }, // Affiliated Managers Group
  { ticker: "ASB", sector: "Financials" }, // Associated Bank
  { ticker: "BHF", sector: "Financials" }, // Brighthouse Financial
  { ticker: "CBSH", sector: "Financials" }, // Commerce Bancshares
  { ticker: "CFR", sector: "Financials" }, // Frost Bank
  { ticker: "CG", sector: "Financials" }, // Carlyle Group (The)
  { ticker: "CHYM", sector: "Financials" }, // Chime Financial
  { ticker: "CNO", sector: "Financials" }, // CNO Financial Group
  { ticker: "COLB", sector: "Financials" }, // Columbia Banking System
  { ticker: "CRBG", sector: "Financials" }, // Corebridge Financial
  { ticker: "EEFT", sector: "Financials" }, // Euronet Worldwide
  { ticker: "EQH", sector: "Financials" }, // Equitable Holdings
  { ticker: "ESNT", sector: "Financials" }, // Essent Group Ltd.
  { ticker: "EVR", sector: "Financials" }, // Evercore
  { ticker: "EWBC", sector: "Financials" }, // East West Bancorp
  { ticker: "FAF", sector: "Financials" }, // First American Financial Corporation
  { ticker: "FCFS", sector: "Financials" }, // FirstCash
  { ticker: "FFIN", sector: "Financials" }, // First Financial Bankshares
  { ticker: "FHI", sector: "Financials" }, // Federated Hermes
  { ticker: "FHN", sector: "Financials" }, // First Horizon
  { ticker: "FLG", sector: "Financials" }, // Flagstar Bank
  { ticker: "FNB", sector: "Financials" }, // FNB Corporation (Yahoo: F.N.B. Corporation)
  { ticker: "FNF", sector: "Financials" }, // Fidelity National Financial
  { ticker: "FOUR", sector: "Financials" }, // Shift4
  { ticker: "GBCI", sector: "Financials" }, // Glacier Bancorp
  { ticker: "HLI", sector: "Financials" }, // Houlihan Lokey
  { ticker: "HLNE", sector: "Financials" }, // Hamilton Lane
  { ticker: "HOMB", sector: "Financials" }, // Home BancShares
  { ticker: "HWC", sector: "Financials" }, // Hancock Whitney
  { ticker: "IBOC", sector: "Financials" }, // Intl Bancshares Corp
  { ticker: "JEF", sector: "Financials" }, // Jefferies
  { ticker: "KNSL", sector: "Financials" }, // Kinsale Capital Group
  { ticker: "MORN", sector: "Financials" }, // Morningstar, Inc.
  { ticker: "MTG", sector: "Financials" }, // MGIC Investment Corporation
  { ticker: "NLY", sector: "Financials" }, // Annaly Capital Management
  { ticker: "ONB", sector: "Financials" }, // Old National Bank
  { ticker: "ORI", sector: "Financials" }, // Old Republic International
  { ticker: "OZK", sector: "Financials" }, // Bank OZK
  { ticker: "PB", sector: "Financials" }, // Prosperity Bancshares
  { ticker: "PNFP", sector: "Financials" }, // Pinnacle Financial Partners
  { ticker: "PRI", sector: "Financials" }, // Primerica
  { ticker: "RGA", sector: "Financials" }, // Reinsurance Group of America
  { ticker: "RLI", sector: "Financials" }, // RLI Corp.
  { ticker: "RNR", sector: "Financials" }, // RenaissanceRe
  { ticker: "RYAN", sector: "Financials" }, // Ryan Specialty
  { ticker: "SEIC", sector: "Financials" }, // SEI Investments Company
  { ticker: "SF", sector: "Financials" }, // Stifel
  { ticker: "SIGI", sector: "Financials" }, // Selective Insurance Group
  { ticker: "SLM", sector: "Financials" }, // SLM Corp
  { ticker: "SSB", sector: "Financials" }, // South State Bank
  { ticker: "STWD", sector: "Financials" }, // Starwood Property Trust
  { ticker: "THG", sector: "Financials" }, // Hanover Insurance
  { ticker: "TOST", sector: "Financials" }, // Toast, Inc.
  { ticker: "UBSI", sector: "Financials" }, // United Bankshares
  { ticker: "UMBF", sector: "Financials" }, // UMB Financial Corp.
  { ticker: "UNM", sector: "Financials" }, // Unum
  { ticker: "VLY", sector: "Financials" }, // Valley Bank
  { ticker: "VOYA", sector: "Financials" }, // Voya Financial
  { ticker: "WAL", sector: "Financials" }, // Western Alliance Bancorporation
  { ticker: "WEX", sector: "Financials" }, // WEX Inc.
  { ticker: "WTFC", sector: "Financials" }, // Wintrust Financial
  { ticker: "ZION", sector: "Financials" }, // Zions Bancorporation
  // ── Health Care ──
  { ticker: "ARWR", sector: "Health Care" }, // Arrowhead Pharmaceuticals
  { ticker: "AVTR", sector: "Health Care" }, // Avantor
  { ticker: "BIO", sector: "Health Care" }, // Bio-Rad Laboratories
  { ticker: "BMRN", sector: "Health Care" }, // BioMarin Pharmaceutical
  { ticker: "BRKR", sector: "Health Care" }, // Bruker
  { ticker: "BTSG", sector: "Health Care" }, // BrightSpring Health Services
  { ticker: "CHE", sector: "Health Care" }, // Chemed Corp.
  { ticker: "CORT", sector: "Health Care" }, // Corcept Therapeutics
  { ticker: "CYTK", sector: "Health Care" }, // Cytokinetics
  { ticker: "DOCS", sector: "Health Care" }, // Doximity
  { ticker: "EHC", sector: "Health Care" }, // Encompass Health
  { ticker: "ELAN", sector: "Health Care" }, // Elanco
  { ticker: "ENSG", sector: "Health Care" }, // Ensign Group
  { ticker: "EXEL", sector: "Health Care" }, // Exelixis
  { ticker: "GKOS", sector: "Health Care" }, // Glaukos
  { ticker: "GMED", sector: "Health Care" }, // Globus Medical
  { ticker: "HAE", sector: "Health Care" }, // Haemonetics
  { ticker: "HALO", sector: "Health Care" }, // Halozyme
  { ticker: "HIMS", sector: "Health Care" }, // Hims & Hers Health
  { ticker: "HQY", sector: "Health Care" }, // HealthEquity
  { ticker: "JAZZ", sector: "Health Care" }, // Jazz Pharmaceuticals
  { ticker: "KRYS", sector: "Health Care" }, // Krystal Biotech
  { ticker: "LIVN", sector: "Health Care" }, // LivaNova
  { ticker: "LNTH", sector: "Health Care" }, // Lantheus Holdings
  { ticker: "MEDP", sector: "Health Care" }, // Medpace
  { ticker: "MOH", sector: "Health Care" }, // Molina Healthcare
  { ticker: "NBIX", sector: "Health Care" }, // Neurocrine Biosciences
  { ticker: "NVST", sector: "Health Care" }, // Envista Holdings
  { ticker: "OPCH", sector: "Health Care" }, // Option Care Health
  { ticker: "PEN", sector: "Health Care" }, // Penumbra, Inc.
  { ticker: "RGEN", sector: "Health Care" }, // Repligen
  { ticker: "ROIV", sector: "Health Care" }, // Roivant Sciences
  { ticker: "SHC", sector: "Health Care" }, // Sotera Health
  { ticker: "THC", sector: "Health Care" }, // Tenet Health
  { ticker: "UTHR", sector: "Health Care" }, // United Therapeutics
  { ticker: "XRAY", sector: "Health Care" }, // Dentsply Sirona
  // ── Industrials ──
  { ticker: "AAL", sector: "Industrials" }, // American Airlines Group
  { ticker: "AAON", sector: "Industrials" }, // AAON
  { ticker: "ACM", sector: "Industrials" }, // AECOM
  { ticker: "AGCO", sector: "Industrials" }, // AGCO
  { ticker: "AIT", sector: "Industrials" }, // Applied Industrial Technologies
  { ticker: "ALK", sector: "Industrials" }, // Alaska Air Group
  { ticker: "ALSN", sector: "Industrials" }, // Allison Transmission
  { ticker: "APG", sector: "Industrials" }, // APi Group
  { ticker: "ATI", sector: "Industrials" }, // ATI Inc.
  { ticker: "AVAV", sector: "Industrials" }, // AeroVironment
  { ticker: "AYI", sector: "Industrials" }, // Acuity Brands
  { ticker: "BAH", sector: "Industrials" }, // Booz Allen Hamilton
  { ticker: "BCO", sector: "Industrials" }, // Brink's
  { ticker: "BWXT", sector: "Industrials" }, // BWX Technologies
  { ticker: "CACI", sector: "Industrials" }, // CACI International
  { ticker: "CAR", sector: "Industrials" }, // Avis Budget Group
  { ticker: "CLH", sector: "Industrials" }, // Clean Harbors
  { ticker: "CNH", sector: "Industrials" }, // CNH Industrial
  { ticker: "CNM", sector: "Industrials" }, // Core & Main
  { ticker: "CR", sector: "Industrials" }, // Crane
  { ticker: "CRS", sector: "Industrials" }, // Carpenter Technology
  { ticker: "CSL", sector: "Industrials" }, // Carlisle Companies
  { ticker: "CW", sector: "Industrials" }, // Curtiss-Wright
  { ticker: "DCI", sector: "Industrials" }, // Donaldson Company
  { ticker: "DY", sector: "Industrials" }, // Dycom Industries
  { ticker: "ENS", sector: "Industrials" }, // EnerSys
  { ticker: "ESAB", sector: "Industrials" }, // ESAB
  { ticker: "EXLS", sector: "Industrials" }, // EXL Service (Yahoo: ExlService Holdings, Inc.)
  { ticker: "EXPO", sector: "Industrials" }, // Exponent, Inc.
  { ticker: "FBIN", sector: "Industrials" }, // Fortune Brands Innovations
  { ticker: "FCN", sector: "Industrials" }, // FTI Consulting
  { ticker: "FLR", sector: "Industrials" }, // Fluor
  { ticker: "FLS", sector: "Industrials" }, // Flowserve
  { ticker: "G", sector: "Industrials" }, // Genpact
  { ticker: "GATX", sector: "Industrials" }, // GATX
  { ticker: "GGG", sector: "Industrials" }, // Graco Inc.
  { ticker: "GXO", sector: "Industrials" }, // GXO Logistics
  { ticker: "HXL", sector: "Industrials" }, // Hexcel
  { ticker: "IESC", sector: "Industrials" }, // IES Holdings
  { ticker: "ITT", sector: "Industrials" }, // ITT Inc.
  { ticker: "KBR", sector: "Industrials" }, // KBR, Inc.
  { ticker: "KEX", sector: "Industrials" }, // Kirby Corporation
  { ticker: "KNX", sector: "Industrials" }, // Knight-Swift
  { ticker: "KTOS", sector: "Industrials" }, // Kratos Defense & Security Solutions
  { ticker: "LECO", sector: "Industrials" }, // Lincoln Electric
  { ticker: "LPX", sector: "Industrials" }, // Louisiana-Pacific
  { ticker: "LSTR", sector: "Industrials" }, // Landstar System
  { ticker: "MIDD", sector: "Industrials" }, // Middleby
  { ticker: "MLI", sector: "Industrials" }, // Mueller Industries
  { ticker: "MMS", sector: "Industrials" }, // Maximus Inc.
  { ticker: "MOG-A", sector: "Industrials" }, // Moog Inc.
  { ticker: "MSA", sector: "Industrials" }, // MSA Safety
  { ticker: "MSM", sector: "Industrials" }, // MSC Industrial Direct
  { ticker: "MTZ", sector: "Industrials" }, // MasTec
  { ticker: "NVT", sector: "Industrials" }, // nVent Electric plc
  { ticker: "NXT", sector: "Industrials" }, // Nextpower
  { ticker: "OC", sector: "Industrials" }, // Owens Corning
  { ticker: "OSK", sector: "Industrials" }, // Oshkosh
  { ticker: "PCTY", sector: "Industrials" }, // Paylocity
  { ticker: "PSN", sector: "Industrials" }, // Parsons Corporation
  { ticker: "R", sector: "Industrials" }, // Ryder
  { ticker: "RBA", sector: "Industrials" }, // RB Global
  { ticker: "RBC", sector: "Industrials" }, // RBC Bearings
  { ticker: "RRX", sector: "Industrials" }, // Regal Rexnord
  { ticker: "SAIA", sector: "Industrials" }, // Saia
  { ticker: "SAIC", sector: "Industrials" }, // Science Applications Intl Corp
  { ticker: "SARO", sector: "Industrials" }, // StandardAero
  { ticker: "SPXC", sector: "Industrials" }, // SPX Technologies
  { ticker: "SSD", sector: "Industrials" }, // Simpson Manufacturing
  { ticker: "ST", sector: "Industrials" }, // Sensata Technologies
  { ticker: "STRL", sector: "Industrials" }, // Sterling Infrastructure
  { ticker: "TEX", sector: "Industrials" }, // Terex
  { ticker: "TKR", sector: "Industrials" }, // Timken
  { ticker: "TREX", sector: "Industrials" }, // Trex
  { ticker: "TRU", sector: "Industrials" }, // TransUnion
  { ticker: "TTC", sector: "Industrials" }, // Toro
  { ticker: "TTEK", sector: "Industrials" }, // Tetra Tech
  { ticker: "UFPI", sector: "Industrials" }, // UFP Industries
  { ticker: "ULS", sector: "Industrials" }, // UL Solutions
  { ticker: "VICR", sector: "Industrials" }, // Vicor Corporation
  { ticker: "VMI", sector: "Industrials" }, // Valmont Industries
  { ticker: "WCC", sector: "Industrials" }, // WESCO International
  { ticker: "WMS", sector: "Industrials" }, // Advanced Drainage Systems
  { ticker: "WSO", sector: "Industrials" }, // Watsco
  { ticker: "WTS", sector: "Industrials" }, // Watts Water Technologies
  { ticker: "WWD", sector: "Industrials" }, // Woodward, Inc.
  { ticker: "XPO", sector: "Industrials" }, // XPO, Inc.
  // ── Information Technology ──
  { ticker: "AEIS", sector: "Information Technology" }, // Advanced Energy
  { ticker: "ALGM", sector: "Information Technology" }, // Allegro MicroSystems
  { ticker: "AMKR", sector: "Information Technology" }, // Amkor Technology
  { ticker: "APPF", sector: "Information Technology" }, // AppFolio
  { ticker: "ARW", sector: "Information Technology" }, // Arrow Electronics
  { ticker: "AVT", sector: "Information Technology" }, // Avnet
  { ticker: "BDC", sector: "Information Technology" }, // Belden Inc.
  { ticker: "BILL", sector: "Information Technology" }, // Bill Holdings
  { ticker: "BSY", sector: "Information Technology" }, // Bentley Systems
  { ticker: "CGNX", sector: "Information Technology" }, // Cognex
  { ticker: "CRUS", sector: "Information Technology" }, // Cirrus Logic
  { ticker: "CVLT", sector: "Information Technology" }, // CommVault Systems
  { ticker: "CXT", sector: "Information Technology" }, // Crane NXT
  { ticker: "DBX", sector: "Information Technology" }, // Dropbox
  { ticker: "DLB", sector: "Information Technology" }, // Dolby
  { ticker: "DOCN", sector: "Information Technology" }, // DigitalOcean
  { ticker: "DOCU", sector: "Information Technology" }, // Docusign
  { ticker: "DT", sector: "Information Technology" }, // Dynatrace
  { ticker: "ENTG", sector: "Information Technology" }, // Entegris
  { ticker: "FN", sector: "Information Technology" }, // Fabrinet
  { ticker: "FORM", sector: "Information Technology" }, // FormFactor
  { ticker: "GWRE", sector: "Information Technology" }, // Guidewire Software
  { ticker: "HUBS", sector: "Information Technology" }, // HubSpot
  { ticker: "IDCC", sector: "Information Technology" }, // InterDigital
  { ticker: "IPGP", sector: "Information Technology" }, // IPG Photonics
  { ticker: "KD", sector: "Information Technology" }, // Kyndryl
  { ticker: "LFUS", sector: "Information Technology" }, // Littelfuse
  { ticker: "LSCC", sector: "Information Technology" }, // Lattice Semiconductor
  { ticker: "MANH", sector: "Information Technology" }, // Manhattan Associates
  { ticker: "MKSI", sector: "Information Technology" }, // MKS Instruments
  { ticker: "MTSI", sector: "Information Technology" }, // MACOM Technology Solutions
  { ticker: "NOVT", sector: "Information Technology" }, // Novanta
  { ticker: "NTNX", sector: "Information Technology" }, // Nutanix
  { ticker: "OLED", sector: "Information Technology" }, // Universal Display
  { ticker: "ONTO", sector: "Information Technology" }, // Onto Innovation
  { ticker: "PATH", sector: "Information Technology" }, // UiPath
  { ticker: "PEGA", sector: "Information Technology" }, // Pegasystems
  { ticker: "QLYS", sector: "Information Technology" }, // Qualys
  { ticker: "RMBS", sector: "Information Technology" }, // Rambus
  { ticker: "SANM", sector: "Information Technology" }, // Sanmina Corporation
  { ticker: "SITM", sector: "Information Technology" }, // SiTime
  { ticker: "SLAB", sector: "Information Technology" }, // Silicon Labs
  { ticker: "SMTC", sector: "Information Technology" }, // Semtech
  { ticker: "SNX", sector: "Information Technology" }, // TD Synnex
  { ticker: "SYNA", sector: "Information Technology" }, // Synaptics
  { ticker: "TTMI", sector: "Information Technology" }, // TTM Technologies
  { ticker: "VIAV", sector: "Information Technology" }, // Viavi Solutions
  { ticker: "VNT", sector: "Information Technology" }, // Vontier
  // ── Materials ──
  { ticker: "AA", sector: "Materials" }, // Alcoa
  { ticker: "ASH", sector: "Materials" }, // Ashland Global
  { ticker: "ATR", sector: "Materials" }, // AptarGroup
  { ticker: "AVNT", sector: "Materials" }, // Avient
  { ticker: "AXTA", sector: "Materials" }, // Axalta
  { ticker: "CBT", sector: "Materials" }, // Cabot Corp
  { ticker: "CCK", sector: "Materials" }, // Crown Holdings
  { ticker: "CDE", sector: "Materials" }, // Coeur Mining
  { ticker: "CLF", sector: "Materials" }, // Cleveland-Cliffs
  { ticker: "CMC", sector: "Materials" }, // Commercial Metals
  { ticker: "CTVA", sector: "Materials" }, // Corteva
  { ticker: "EXP", sector: "Materials" }, // Eagle Materials
  { ticker: "GEF", sector: "Materials" }, // Greif, Inc.
  { ticker: "GPK", sector: "Materials" }, // Graphic Packaging
  { ticker: "HL", sector: "Materials" }, // Hecla Mining
  { ticker: "JHX", sector: "Materials" }, // James Hardie Industries
  { ticker: "KNF", sector: "Materials" }, // Knife River Corporation
  { ticker: "MP", sector: "Materials" }, // MP Materials
  { ticker: "NEU", sector: "Materials" }, // NewMarket Corporation
  { ticker: "RGLD", sector: "Materials" }, // Royal Gold
  { ticker: "RPM", sector: "Materials" }, // RPM International
  { ticker: "RS", sector: "Materials" }, // Reliance, Inc.
  { ticker: "SLGN", sector: "Materials" }, // Silgan Holdings
  { ticker: "SMG", sector: "Materials" }, // Scotts Miracle-Gro Company
  { ticker: "SOLS", sector: "Materials" }, // Solstice Advanced Materials
  { ticker: "SON", sector: "Materials" }, // Sonoco
  { ticker: "WLK", sector: "Materials" }, // Westlake Corporation
  // ── Real Estate ──
  { ticker: "ADC", sector: "Real Estate" }, // Agree Realty
  { ticker: "AHR", sector: "Real Estate" }, // American Healthcare REIT
  { ticker: "AMH", sector: "Real Estate" }, // American Homes 4 Rent
  { ticker: "BRX", sector: "Real Estate" }, // Brixmor Property Group
  { ticker: "CDP", sector: "Real Estate" }, // COPT Defense Properties
  { ticker: "CTRE", sector: "Real Estate" }, // CareTrust REIT
  { ticker: "CUBE", sector: "Real Estate" }, // CubeSmart
  { ticker: "CUZ", sector: "Real Estate" }, // Cousins Properties
  { ticker: "EGP", sector: "Real Estate" }, // EastGroup Properties
  { ticker: "ELS", sector: "Real Estate" }, // Equity Lifestyle Properties
  { ticker: "EPR", sector: "Real Estate" }, // EPR Properties
  { ticker: "FR", sector: "Real Estate" }, // First Industrial Realty Trust
  { ticker: "GLPI", sector: "Real Estate" }, // Gaming and Leisure Properties
  { ticker: "HR", sector: "Real Estate" }, // Healthcare Realty Trust
  { ticker: "IRT", sector: "Real Estate" }, // Independence Realty Trust
  { ticker: "JLL", sector: "Real Estate" }, // Jones Lang LaSalle
  { ticker: "KRC", sector: "Real Estate" }, // Kilroy Realty Corp
  { ticker: "KRG", sector: "Real Estate" }, // Kite Realty Group Trust
  { ticker: "LAMR", sector: "Real Estate" }, // Lamar Advertising Company
  { ticker: "NNN", sector: "Real Estate" }, // NNN Reit
  { ticker: "OHI", sector: "Real Estate" }, // Omega Healthcare Investors
  { ticker: "PK", sector: "Real Estate" }, // Park Hotels & Resorts
  { ticker: "REXR", sector: "Real Estate" }, // Rexford Industrial Realty
  { ticker: "RYN", sector: "Real Estate" }, // Rayonier
  { ticker: "SBRA", sector: "Real Estate" }, // Sabra Health Care REIT
  { ticker: "STAG", sector: "Real Estate" }, // STAG Industrial
  { ticker: "SUI", sector: "Real Estate" }, // Sun Communities
  { ticker: "VNO", sector: "Real Estate" }, // Vornado Realty Trust
  { ticker: "WPC", sector: "Real Estate" }, // W. P. Carey
  // ── Utilities ──
  { ticker: "HZN", sector: "Utilities" }, // Bright Horizon Energy Corporation
  { ticker: "IDA", sector: "Utilities" }, // Idacorp
  { ticker: "NFG", sector: "Utilities" }, // National Fuel Gas
  { ticker: "NJR", sector: "Utilities" }, // New Jersey Resources
  { ticker: "OGE", sector: "Utilities" }, // OGE Energy
  { ticker: "OGS", sector: "Utilities" }, // One Gas
  { ticker: "ORA", sector: "Utilities" }, // Ormat Technologies
  { ticker: "POR", sector: "Utilities" }, // Portland General Electric
  { ticker: "SR", sector: "Utilities" }, // Spire
  { ticker: "SWX", sector: "Utilities" }, // Southwest Gas Corp
  { ticker: "TLN", sector: "Utilities" }, // Talen Energy
  { ticker: "TXNM", sector: "Utilities" }, // TXNM Energy
  { ticker: "UGI", sector: "Utilities" }, // UGI Corp
  { ticker: "WTRG", sector: "Utilities" }, // Essential Utilities
];
