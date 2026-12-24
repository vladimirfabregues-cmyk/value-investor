import type { ScreenableCompany } from "@/lib/screener/cac40";

// S&P 500 constituents from Wikipedia's "List of S&P 500 companies" (read 5 December 2026),
// with their GICS sectors. Class shares use Yahoo's dash form (BRK-B, BF-B).
// Every ticker was checked on Yahoo Finance on 5 December 2026 and kept only if it
// had traded in the previous two weeks.
// Removed on 24 December 2026: Bio-Techne (TECH), AES (AES), taken over and delisted
// (SEC Form 8-K completing the acquisition and Form 25 filed 30 November to 2 December
// 2026).
export const SP500_COMPANIES: ScreenableCompany[] = [
  // ── Communication Services ──
  { ticker: "APP", sector: "Communication Services" }, // AppLovin
  { ticker: "CHTR", sector: "Communication Services" }, // Charter Communications
  { ticker: "CMCSA", sector: "Communication Services" }, // Comcast
  { ticker: "DIS", sector: "Communication Services" }, // Walt Disney Company (The)
  { ticker: "ECHO", sector: "Communication Services" }, // EchoStar
  { ticker: "FOX", sector: "Communication Services" }, // Fox Corporation (Class B)
  { ticker: "FOXA", sector: "Communication Services" }, // Fox Corporation (Class A)
  { ticker: "GOOG", sector: "Communication Services" }, // Alphabet Inc. (Class C)
  { ticker: "GOOGL", sector: "Communication Services" }, // Alphabet Inc. (Class A)
  { ticker: "LYV", sector: "Communication Services" }, // Live Nation Entertainment
  { ticker: "META", sector: "Communication Services" }, // Meta Platforms
  { ticker: "NFLX", sector: "Communication Services" }, // Netflix
  { ticker: "NWS", sector: "Communication Services" }, // News Corp (Class B)
  { ticker: "NWSA", sector: "Communication Services" }, // News Corp (Class A)
  { ticker: "OMC", sector: "Communication Services" }, // Omnicom Group
  { ticker: "RDDT", sector: "Communication Services" }, // Reddit
  { ticker: "SKYD", sector: "Communication Services" }, // Skydance
  { ticker: "T", sector: "Communication Services" }, // AT&T
  { ticker: "TKO", sector: "Communication Services" }, // TKO Group Holdings
  { ticker: "TMUS", sector: "Communication Services" }, // T-Mobile US
  { ticker: "TTWO", sector: "Communication Services" }, // Take-Two Interactive
  { ticker: "VZ", sector: "Communication Services" }, // Verizon
  // ── Consumer Discretionary ──
  { ticker: "ABNB", sector: "Consumer Discretionary" }, // Airbnb
  { ticker: "AMZN", sector: "Consumer Discretionary" }, // Amazon
  { ticker: "APTV", sector: "Consumer Discretionary" }, // Aptiv
  { ticker: "AZO", sector: "Consumer Discretionary" }, // AutoZone
  { ticker: "BBY", sector: "Consumer Discretionary" }, // Best Buy
  { ticker: "BKNG", sector: "Consumer Discretionary" }, // Booking Holdings
  { ticker: "CCL", sector: "Consumer Discretionary" }, // Carnival Corporation
  { ticker: "CMG", sector: "Consumer Discretionary" }, // Chipotle Mexican Grill
  { ticker: "CVNA", sector: "Consumer Discretionary" }, // Carvana
  { ticker: "DASH", sector: "Consumer Discretionary" }, // DoorDash
  { ticker: "DECK", sector: "Consumer Discretionary" }, // Deckers Brands
  { ticker: "DHI", sector: "Consumer Discretionary" }, // D. R. Horton
  { ticker: "DPZ", sector: "Consumer Discretionary" }, // Domino's
  { ticker: "DRI", sector: "Consumer Discretionary" }, // Darden Restaurants
  { ticker: "EBAY", sector: "Consumer Discretionary" }, // eBay Inc.
  { ticker: "EXPE", sector: "Consumer Discretionary" }, // Expedia Group
  { ticker: "F", sector: "Consumer Discretionary" }, // Ford Motor Company
  { ticker: "GM", sector: "Consumer Discretionary" }, // General Motors
  { ticker: "GPC", sector: "Consumer Discretionary" }, // Genuine Parts Company
  { ticker: "GRMN", sector: "Consumer Discretionary" }, // Garmin
  { ticker: "HAS", sector: "Consumer Discretionary" }, // Hasbro
  { ticker: "HD", sector: "Consumer Discretionary" }, // Home Depot (The)
  { ticker: "HLT", sector: "Consumer Discretionary" }, // Hilton Worldwide
  { ticker: "LEN", sector: "Consumer Discretionary" }, // Lennar
  { ticker: "LOW", sector: "Consumer Discretionary" }, // Lowe's
  { ticker: "LULU", sector: "Consumer Discretionary" }, // Lululemon Athletica
  { ticker: "LVS", sector: "Consumer Discretionary" }, // Las Vegas Sands
  { ticker: "MAR", sector: "Consumer Discretionary" }, // Marriott International
  { ticker: "MCD", sector: "Consumer Discretionary" }, // McDonald's
  { ticker: "MGM", sector: "Consumer Discretionary" }, // MGM Resorts
  { ticker: "NCLH", sector: "Consumer Discretionary" }, // Norwegian Cruise Line Holdings
  { ticker: "NKE", sector: "Consumer Discretionary" }, // Nike, Inc.
  { ticker: "NVR", sector: "Consumer Discretionary" }, // NVR, Inc.
  { ticker: "ORLY", sector: "Consumer Discretionary" }, // O'Reilly Automotive
  { ticker: "PHM", sector: "Consumer Discretionary" }, // PulteGroup
  { ticker: "RCL", sector: "Consumer Discretionary" }, // Royal Caribbean Group
  { ticker: "RL", sector: "Consumer Discretionary" }, // Ralph Lauren Corporation
  { ticker: "ROST", sector: "Consumer Discretionary" }, // Ross Stores
  { ticker: "SBUX", sector: "Consumer Discretionary" }, // Starbucks
  { ticker: "TJX", sector: "Consumer Discretionary" }, // TJX Companies
  { ticker: "TPR", sector: "Consumer Discretionary" }, // Tapestry, Inc.
  { ticker: "TSCO", sector: "Consumer Discretionary" }, // Tractor Supply
  { ticker: "TSLA", sector: "Consumer Discretionary" }, // Tesla, Inc.
  { ticker: "ULTA", sector: "Consumer Discretionary" }, // Ulta Beauty
  { ticker: "WSM", sector: "Consumer Discretionary" }, // Williams-Sonoma, Inc.
  { ticker: "WYNN", sector: "Consumer Discretionary" }, // Wynn Resorts
  { ticker: "YUM", sector: "Consumer Discretionary" }, // Yum! Brands
  // ── Consumer Staples ──
  { ticker: "ADM", sector: "Consumer Staples" }, // Archer Daniels Midland
  { ticker: "BF-B", sector: "Consumer Staples" }, // Brown–Forman (Yahoo: Brown-Forman Corporation)
  { ticker: "BG", sector: "Consumer Staples" }, // Bunge Global
  { ticker: "CASY", sector: "Consumer Staples" }, // Casey's
  { ticker: "CHD", sector: "Consumer Staples" }, // Church & Dwight
  { ticker: "CL", sector: "Consumer Staples" }, // Colgate-Palmolive
  { ticker: "CLX", sector: "Consumer Staples" }, // Clorox
  { ticker: "COST", sector: "Consumer Staples" }, // Costco
  { ticker: "DG", sector: "Consumer Staples" }, // Dollar General
  { ticker: "DLTR", sector: "Consumer Staples" }, // Dollar Tree
  { ticker: "EL", sector: "Consumer Staples" }, // Estée Lauder Companies (The)
  { ticker: "GIS", sector: "Consumer Staples" }, // General Mills
  { ticker: "HRL", sector: "Consumer Staples" }, // Hormel Foods
  { ticker: "HSY", sector: "Consumer Staples" }, // Hershey Company (The)
  { ticker: "KDP", sector: "Consumer Staples" }, // Keurig Dr Pepper
  { ticker: "KHC", sector: "Consumer Staples" }, // Kraft Heinz
  { ticker: "KMB", sector: "Consumer Staples" }, // Kimberly-Clark
  { ticker: "KO", sector: "Consumer Staples" }, // Coca-Cola Company (The)
  { ticker: "KR", sector: "Consumer Staples" }, // Kroger
  { ticker: "MDLZ", sector: "Consumer Staples" }, // Mondelez International
  { ticker: "MKC", sector: "Consumer Staples" }, // McCormick & Company
  { ticker: "MNST", sector: "Consumer Staples" }, // Monster Beverage
  { ticker: "MO", sector: "Consumer Staples" }, // Altria
  { ticker: "PEP", sector: "Consumer Staples" }, // PepsiCo
  { ticker: "PG", sector: "Consumer Staples" }, // Procter & Gamble
  { ticker: "PM", sector: "Consumer Staples" }, // Philip Morris International
  { ticker: "SJM", sector: "Consumer Staples" }, // J.M. Smucker Company (The)
  { ticker: "STZ", sector: "Consumer Staples" }, // Constellation Brands
  { ticker: "SYY", sector: "Consumer Staples" }, // Sysco
  { ticker: "TGT", sector: "Consumer Staples" }, // Target Corporation
  { ticker: "TSN", sector: "Consumer Staples" }, // Tyson Foods
  { ticker: "VYLR", sector: "Consumer Staples" }, // Vylor
  { ticker: "WMT", sector: "Consumer Staples" }, // Walmart
  // ── Energy ──
  { ticker: "APA", sector: "Energy" }, // APA Corporation
  { ticker: "BKR", sector: "Energy" }, // Baker Hughes
  { ticker: "COP", sector: "Energy" }, // ConocoPhillips
  { ticker: "CVX", sector: "Energy" }, // Chevron Corporation
  { ticker: "DVN", sector: "Energy" }, // Devon Energy
  { ticker: "EOG", sector: "Energy" }, // EOG Resources
  { ticker: "EQT", sector: "Energy" }, // EQT Corporation
  { ticker: "EXE", sector: "Energy" }, // Expand Energy
  { ticker: "FANG", sector: "Energy" }, // Diamondback Energy
  { ticker: "HAL", sector: "Energy" }, // Halliburton
  { ticker: "KMI", sector: "Energy" }, // Kinder Morgan
  { ticker: "MPC", sector: "Energy" }, // Marathon Petroleum
  { ticker: "OKE", sector: "Energy" }, // Oneok
  { ticker: "OXY", sector: "Energy" }, // Occidental Petroleum
  { ticker: "PSX", sector: "Energy" }, // Phillips 66
  { ticker: "SLB", sector: "Energy" }, // Schlumberger (Yahoo: SLB N.V.)
  { ticker: "TPL", sector: "Energy" }, // Texas Pacific Land Corporation
  { ticker: "TRGP", sector: "Energy" }, // Targa Resources
  { ticker: "VLO", sector: "Energy" }, // Valero Energy
  { ticker: "WMB", sector: "Energy" }, // Williams Companies
  { ticker: "XOM", sector: "Energy" }, // ExxonMobil
  // ── Financials ──
  { ticker: "ACGL", sector: "Financials" }, // Arch Capital Group
  { ticker: "AFL", sector: "Financials" }, // Aflac
  { ticker: "AIG", sector: "Financials" }, // American International Group
  { ticker: "AIZ", sector: "Financials" }, // Assurant
  { ticker: "AJG", sector: "Financials" }, // Arthur J. Gallagher & Co.
  { ticker: "ALL", sector: "Financials" }, // Allstate
  { ticker: "AMP", sector: "Financials" }, // Ameriprise Financial
  { ticker: "AON", sector: "Financials" }, // Aon plc
  { ticker: "APO", sector: "Financials" }, // Apollo Global Management
  { ticker: "ARES", sector: "Financials" }, // Ares Management
  { ticker: "AXP", sector: "Financials" }, // American Express
  { ticker: "BAC", sector: "Financials" }, // Bank of America
  { ticker: "BEN", sector: "Financials" }, // Franklin Resources
  { ticker: "BLK", sector: "Financials" }, // BlackRock
  { ticker: "BNY", sector: "Financials" }, // BNY Mellon
  { ticker: "BRK-B", sector: "Financials" }, // Berkshire Hathaway
  { ticker: "BRO", sector: "Financials" }, // Brown & Brown
  { ticker: "BX", sector: "Financials" }, // Blackstone Inc.
  { ticker: "C", sector: "Financials" }, // Citigroup
  { ticker: "CB", sector: "Financials" }, // Chubb Limited
  { ticker: "CBOE", sector: "Financials" }, // Cboe Global Markets
  { ticker: "CFG", sector: "Financials" }, // Citizens Financial Group
  { ticker: "CINF", sector: "Financials" }, // Cincinnati Financial
  { ticker: "CME", sector: "Financials" }, // CME Group
  { ticker: "COF", sector: "Financials" }, // Capital One
  { ticker: "COIN", sector: "Financials" }, // Coinbase
  { ticker: "CPAY", sector: "Financials" }, // Corpay
  { ticker: "EG", sector: "Financials" }, // Everest Group
  { ticker: "ERIE", sector: "Financials" }, // Erie Indemnity
  { ticker: "FDS", sector: "Financials" }, // FactSet
  { ticker: "FIS", sector: "Financials" }, // Fidelity National Information Services
  { ticker: "FISV", sector: "Financials" }, // Fiserv
  { ticker: "FITB", sector: "Financials" }, // Fifth Third Bancorp
  { ticker: "GL", sector: "Financials" }, // Globe Life
  { ticker: "GPN", sector: "Financials" }, // Global Payments
  { ticker: "GS", sector: "Financials" }, // Goldman Sachs
  { ticker: "HBAN", sector: "Financials" }, // Huntington Bancshares
  { ticker: "HIG", sector: "Financials" }, // Hartford (The)
  { ticker: "HOOD", sector: "Financials" }, // Robinhood Markets
  { ticker: "IBKR", sector: "Financials" }, // Interactive Brokers
  { ticker: "ICE", sector: "Financials" }, // Intercontinental Exchange
  { ticker: "IVZ", sector: "Financials" }, // Invesco
  { ticker: "JKHY", sector: "Financials" }, // Jack Henry & Associates
  { ticker: "JPM", sector: "Financials" }, // JPMorgan Chase
  { ticker: "KEY", sector: "Financials" }, // KeyCorp
  { ticker: "KKR", sector: "Financials" }, // KKR & Co.
  { ticker: "L", sector: "Financials" }, // Loews Corporation
  { ticker: "MA", sector: "Financials" }, // Mastercard
  { ticker: "MCO", sector: "Financials" }, // Moody's Corporation
  { ticker: "MET", sector: "Financials" }, // MetLife
  { ticker: "MRSH", sector: "Financials" }, // Marsh McLennan
  { ticker: "MS", sector: "Financials" }, // Morgan Stanley
  { ticker: "MSCI", sector: "Financials" }, // MSCI
  { ticker: "MTB", sector: "Financials" }, // M&T Bank
  { ticker: "NDAQ", sector: "Financials" }, // Nasdaq, Inc.
  { ticker: "NTRS", sector: "Financials" }, // Northern Trust
  { ticker: "PFG", sector: "Financials" }, // Principal Financial Group
  { ticker: "PGR", sector: "Financials" }, // Progressive Corporation
  { ticker: "PNC", sector: "Financials" }, // PNC Financial Services
  { ticker: "PRU", sector: "Financials" }, // Prudential Financial
  { ticker: "PYPL", sector: "Financials" }, // PayPal
  { ticker: "RF", sector: "Financials" }, // Regions Financial Corporation
  { ticker: "RJF", sector: "Financials" }, // Raymond James Financial
  { ticker: "SCHW", sector: "Financials" }, // Charles Schwab Corporation
  { ticker: "SPGI", sector: "Financials" }, // S&P Global
  { ticker: "STT", sector: "Financials" }, // State Street Corporation
  { ticker: "SYF", sector: "Financials" }, // Synchrony Financial
  { ticker: "TFC", sector: "Financials" }, // Truist Financial
  { ticker: "TROW", sector: "Financials" }, // T. Rowe Price
  { ticker: "TRV", sector: "Financials" }, // Travelers Companies (The)
  { ticker: "USB", sector: "Financials" }, // U.S. Bancorp
  { ticker: "V", sector: "Financials" }, // Visa Inc.
  { ticker: "WFC", sector: "Financials" }, // Wells Fargo
  { ticker: "WRB", sector: "Financials" }, // W. R. Berkley Corporation
  { ticker: "WTW", sector: "Financials" }, // Willis Towers Watson
  { ticker: "XYZ", sector: "Financials" }, // Block, Inc.
  // ── Health Care ──
  { ticker: "A", sector: "Health Care" }, // Agilent Technologies
  { ticker: "ABBV", sector: "Health Care" }, // AbbVie
  { ticker: "ABT", sector: "Health Care" }, // Abbott Laboratories
  { ticker: "ALGN", sector: "Health Care" }, // Align Technology
  { ticker: "AMGN", sector: "Health Care" }, // Amgen
  { ticker: "BAX", sector: "Health Care" }, // Baxter International
  { ticker: "BDX", sector: "Health Care" }, // Becton Dickinson
  { ticker: "BIIB", sector: "Health Care" }, // Biogen
  { ticker: "BMY", sector: "Health Care" }, // Bristol Myers Squibb
  { ticker: "BSX", sector: "Health Care" }, // Boston Scientific
  { ticker: "CAH", sector: "Health Care" }, // Cardinal Health
  { ticker: "CI", sector: "Health Care" }, // Cigna
  { ticker: "CNC", sector: "Health Care" }, // Centene Corporation
  { ticker: "COO", sector: "Health Care" }, // Cooper Companies (The)
  { ticker: "COR", sector: "Health Care" }, // Cencora
  { ticker: "CRL", sector: "Health Care" }, // Charles River Laboratories
  { ticker: "CVS", sector: "Health Care" }, // CVS Health
  { ticker: "DGX", sector: "Health Care" }, // Quest Diagnostics
  { ticker: "DHR", sector: "Health Care" }, // Danaher Corporation
  { ticker: "DVA", sector: "Health Care" }, // DaVita
  { ticker: "DXCM", sector: "Health Care" }, // Dexcom
  { ticker: "ELV", sector: "Health Care" }, // Elevance Health
  { ticker: "EW", sector: "Health Care" }, // Edwards Lifesciences
  { ticker: "GEHC", sector: "Health Care" }, // GE HealthCare
  { ticker: "GILD", sector: "Health Care" }, // Gilead Sciences
  { ticker: "HCA", sector: "Health Care" }, // HCA Healthcare
  { ticker: "HSIC", sector: "Health Care" }, // Henry Schein
  { ticker: "HUM", sector: "Health Care" }, // Humana
  { ticker: "IDXX", sector: "Health Care" }, // Idexx Laboratories
  { ticker: "ILMN", sector: "Health Care" }, // Illumina, Inc.
  { ticker: "INCY", sector: "Health Care" }, // Incyte
  { ticker: "IQV", sector: "Health Care" }, // IQVIA
  { ticker: "ISRG", sector: "Health Care" }, // Intuitive Surgical
  { ticker: "JNJ", sector: "Health Care" }, // Johnson & Johnson
  { ticker: "LH", sector: "Health Care" }, // Labcorp
  { ticker: "LLY", sector: "Health Care" }, // Lilly (Eli)
  { ticker: "MCK", sector: "Health Care" }, // McKesson
  { ticker: "MDT", sector: "Health Care" }, // Medtronic
  { ticker: "MRK", sector: "Health Care" }, // Merck & Co.
  { ticker: "MRNA", sector: "Health Care" }, // Moderna
  { ticker: "MTD", sector: "Health Care" }, // Mettler Toledo
  { ticker: "PFE", sector: "Health Care" }, // Pfizer
  { ticker: "PODD", sector: "Health Care" }, // Insulet Corporation
  { ticker: "REGN", sector: "Health Care" }, // Regeneron Pharmaceuticals
  { ticker: "RMD", sector: "Health Care" }, // ResMed
  { ticker: "RVTY", sector: "Health Care" }, // Revvity
  { ticker: "SOLV", sector: "Health Care" }, // Solventum
  { ticker: "STE", sector: "Health Care" }, // Steris
  { ticker: "SYK", sector: "Health Care" }, // Stryker Corporation
  { ticker: "TMO", sector: "Health Care" }, // Thermo Fisher Scientific
  { ticker: "UHS", sector: "Health Care" }, // Universal Health Services
  { ticker: "UNH", sector: "Health Care" }, // UnitedHealth Group
  { ticker: "VEEV", sector: "Health Care" }, // Veeva Systems
  { ticker: "VRTX", sector: "Health Care" }, // Vertex Pharmaceuticals
  { ticker: "VTRS", sector: "Health Care" }, // Viatris
  { ticker: "WAT", sector: "Health Care" }, // Waters Corporation
  { ticker: "WST", sector: "Health Care" }, // West Pharmaceutical Services
  { ticker: "ZBH", sector: "Health Care" }, // Zimmer Biomet
  { ticker: "ZTS", sector: "Health Care" }, // Zoetis
  // ── Industrials ──
  { ticker: "ADP", sector: "Industrials" }, // Automatic Data Processing
  { ticker: "ALLE", sector: "Industrials" }, // Allegion
  { ticker: "AME", sector: "Industrials" }, // Ametek
  { ticker: "AOS", sector: "Industrials" }, // A. O. Smith
  { ticker: "AXON", sector: "Industrials" }, // Axon Enterprise
  { ticker: "BA", sector: "Industrials" }, // Boeing
  { ticker: "BE", sector: "Industrials" }, // Bloom Energy
  { ticker: "BR", sector: "Industrials" }, // Broadridge Financial Solutions
  { ticker: "CARR", sector: "Industrials" }, // Carrier Global
  { ticker: "CAT", sector: "Industrials" }, // Caterpillar Inc.
  { ticker: "CHRW", sector: "Industrials" }, // C.H. Robinson
  { ticker: "CMI", sector: "Industrials" }, // Cummins
  { ticker: "CPRT", sector: "Industrials" }, // Copart
  { ticker: "CSX", sector: "Industrials" }, // CSX Corporation
  { ticker: "CTAS", sector: "Industrials" }, // Cintas
  { ticker: "DAL", sector: "Industrials" }, // Delta Air Lines
  { ticker: "DD", sector: "Industrials" }, // DuPont
  { ticker: "DE", sector: "Industrials" }, // Deere & Company
  { ticker: "DOV", sector: "Industrials" }, // Dover Corporation
  { ticker: "EFX", sector: "Industrials" }, // Equifax
  { ticker: "EME", sector: "Industrials" }, // Emcor
  { ticker: "EMR", sector: "Industrials" }, // Emerson Electric
  { ticker: "ETN", sector: "Industrials" }, // Eaton Corporation
  { ticker: "EXPD", sector: "Industrials" }, // Expeditors International
  { ticker: "FAST", sector: "Industrials" }, // Fastenal
  { ticker: "FDX", sector: "Industrials" }, // FedEx
  { ticker: "FDXF", sector: "Industrials" }, // FedEx Freight
  { ticker: "FERG", sector: "Industrials" }, // Ferguson Enterprises
  { ticker: "FIX", sector: "Industrials" }, // Comfort Systems USA
  { ticker: "FTV", sector: "Industrials" }, // Fortive
  { ticker: "GD", sector: "Industrials" }, // General Dynamics
  { ticker: "GE", sector: "Industrials" }, // GE Aerospace
  { ticker: "GEV", sector: "Industrials" }, // GE Vernova
  { ticker: "GNRC", sector: "Industrials" }, // Generac
  { ticker: "GWW", sector: "Industrials" }, // W. W. Grainger
  { ticker: "HII", sector: "Industrials" }, // Huntington Ingalls Industries
  { ticker: "HON", sector: "Industrials" }, // Honeywell Technologies
  { ticker: "HONA", sector: "Industrials" }, // Honeywell Aerospace
  { ticker: "HUBB", sector: "Industrials" }, // Hubbell Incorporated
  { ticker: "HWM", sector: "Industrials" }, // Howmet Aerospace
  { ticker: "IEX", sector: "Industrials" }, // IDEX Corporation
  { ticker: "IR", sector: "Industrials" }, // Ingersoll Rand
  { ticker: "ITW", sector: "Industrials" }, // Illinois Tool Works
  { ticker: "J", sector: "Industrials" }, // Jacobs Solutions
  { ticker: "JBHT", sector: "Industrials" }, // J.B. Hunt
  { ticker: "JCI", sector: "Industrials" }, // Johnson Controls
  { ticker: "LDOS", sector: "Industrials" }, // Leidos
  { ticker: "LHX", sector: "Industrials" }, // L3Harris
  { ticker: "LII", sector: "Industrials" }, // Lennox International
  { ticker: "LMT", sector: "Industrials" }, // Lockheed Martin
  { ticker: "LUV", sector: "Industrials" }, // Southwest Airlines
  { ticker: "MAS", sector: "Industrials" }, // Masco
  { ticker: "MMM", sector: "Industrials" }, // 3M
  { ticker: "NDSN", sector: "Industrials" }, // Nordson Corporation
  { ticker: "NOC", sector: "Industrials" }, // Northrop Grumman
  { ticker: "NSC", sector: "Industrials" }, // Norfolk Southern
  { ticker: "ODFL", sector: "Industrials" }, // Old Dominion
  { ticker: "OTIS", sector: "Industrials" }, // Otis Worldwide
  { ticker: "PAYX", sector: "Industrials" }, // Paychex
  { ticker: "PCAR", sector: "Industrials" }, // Paccar
  { ticker: "PH", sector: "Industrials" }, // Parker Hannifin
  { ticker: "PNR", sector: "Industrials" }, // Pentair
  { ticker: "PWR", sector: "Industrials" }, // Quanta Services
  { ticker: "ROK", sector: "Industrials" }, // Rockwell Automation
  { ticker: "ROL", sector: "Industrials" }, // Rollins, Inc.
  { ticker: "RSG", sector: "Industrials" }, // Republic Services
  { ticker: "RTX", sector: "Industrials" }, // RTX Corporation
  { ticker: "SNA", sector: "Industrials" }, // Snap-on
  { ticker: "SWK", sector: "Industrials" }, // Stanley Black & Decker
  { ticker: "TDG", sector: "Industrials" }, // TransDigm Group
  { ticker: "TT", sector: "Industrials" }, // Trane Technologies
  { ticker: "TXT", sector: "Industrials" }, // Textron
  { ticker: "UAL", sector: "Industrials" }, // United Airlines Holdings
  { ticker: "UBER", sector: "Industrials" }, // Uber
  { ticker: "UNP", sector: "Industrials" }, // Union Pacific Corporation
  { ticker: "UPS", sector: "Industrials" }, // United Parcel Service
  { ticker: "URI", sector: "Industrials" }, // United Rentals
  { ticker: "VLTO", sector: "Industrials" }, // Veralto
  { ticker: "VRSK", sector: "Industrials" }, // Verisk Analytics
  { ticker: "VRT", sector: "Industrials" }, // Vertiv
  { ticker: "WAB", sector: "Industrials" }, // Wabtec (Yahoo: Westinghouse Air Brake Technologies Corporation)
  { ticker: "WM", sector: "Industrials" }, // Waste Management
  { ticker: "XYL", sector: "Industrials" }, // Xylem Inc.
  // ── Information Technology ──
  { ticker: "AAPL", sector: "Information Technology" }, // Apple Inc.
  { ticker: "ACN", sector: "Information Technology" }, // Accenture
  { ticker: "ADBE", sector: "Information Technology" }, // Adobe Inc.
  { ticker: "ADI", sector: "Information Technology" }, // Analog Devices
  { ticker: "ADSK", sector: "Information Technology" }, // Autodesk
  { ticker: "AKAM", sector: "Information Technology" }, // Akamai Technologies
  { ticker: "AMAT", sector: "Information Technology" }, // Applied Materials
  { ticker: "AMD", sector: "Information Technology" }, // Advanced Micro Devices
  { ticker: "ANET", sector: "Information Technology" }, // Arista Networks
  { ticker: "APH", sector: "Information Technology" }, // Amphenol
  { ticker: "AVGO", sector: "Information Technology" }, // Broadcom
  { ticker: "CDNS", sector: "Information Technology" }, // Cadence Design Systems
  { ticker: "CDW", sector: "Information Technology" }, // CDW Corporation
  { ticker: "CIEN", sector: "Information Technology" }, // Ciena
  { ticker: "COHR", sector: "Information Technology" }, // Coherent Corp.
  { ticker: "CRM", sector: "Information Technology" }, // Salesforce
  { ticker: "CRWD", sector: "Information Technology" }, // CrowdStrike
  { ticker: "CSCO", sector: "Information Technology" }, // Cisco
  { ticker: "CTSH", sector: "Information Technology" }, // Cognizant
  { ticker: "DDOG", sector: "Information Technology" }, // Datadog
  { ticker: "DELL", sector: "Information Technology" }, // Dell Technologies
  { ticker: "FFIV", sector: "Information Technology" }, // F5, Inc.
  { ticker: "FICO", sector: "Information Technology" }, // Fair Isaac
  { ticker: "FLEX", sector: "Information Technology" }, // Flex Ltd.
  { ticker: "FSLR", sector: "Information Technology" }, // First Solar
  { ticker: "FTNT", sector: "Information Technology" }, // Fortinet
  { ticker: "GDDY", sector: "Information Technology" }, // GoDaddy
  { ticker: "GEN", sector: "Information Technology" }, // Gen Digital
  { ticker: "GLW", sector: "Information Technology" }, // Corning Inc.
  { ticker: "HPE", sector: "Information Technology" }, // Hewlett Packard Enterprise
  { ticker: "HPQ", sector: "Information Technology" }, // HP Inc.
  { ticker: "IBM", sector: "Information Technology" }, // IBM (Yahoo: International Business Machines Corporation)
  { ticker: "INTC", sector: "Information Technology" }, // Intel
  { ticker: "INTU", sector: "Information Technology" }, // Intuit
  { ticker: "IT", sector: "Information Technology" }, // Gartner
  { ticker: "JBL", sector: "Information Technology" }, // Jabil
  { ticker: "KEYS", sector: "Information Technology" }, // Keysight Technologies
  { ticker: "KLAC", sector: "Information Technology" }, // KLA Corporation
  { ticker: "LITE", sector: "Information Technology" }, // Lumentum
  { ticker: "LRCX", sector: "Information Technology" }, // Lam Research
  { ticker: "MCHP", sector: "Information Technology" }, // Microchip Technology
  { ticker: "MPWR", sector: "Information Technology" }, // Monolithic Power Systems
  { ticker: "MRVL", sector: "Information Technology" }, // Marvell Technology
  { ticker: "MSFT", sector: "Information Technology" }, // Microsoft
  { ticker: "MSI", sector: "Information Technology" }, // Motorola Solutions
  { ticker: "MU", sector: "Information Technology" }, // Micron Technology
  { ticker: "NOW", sector: "Information Technology" }, // ServiceNow
  { ticker: "NTAP", sector: "Information Technology" }, // NetApp
  { ticker: "NVDA", sector: "Information Technology" }, // Nvidia
  { ticker: "NXPI", sector: "Information Technology" }, // NXP Semiconductors
  { ticker: "OKTA", sector: "Information Technology" }, // Okta, Inc.
  { ticker: "ON", sector: "Information Technology" }, // ON Semiconductor
  { ticker: "ORCL", sector: "Information Technology" }, // Oracle Corporation
  { ticker: "P", sector: "Information Technology" }, // Everpure
  { ticker: "PANW", sector: "Information Technology" }, // Palo Alto Networks
  { ticker: "PLTR", sector: "Information Technology" }, // Palantir Technologies
  { ticker: "PTC", sector: "Information Technology" }, // PTC Inc.
  { ticker: "Q", sector: "Information Technology" }, // Qnity Electronics
  { ticker: "QCOM", sector: "Information Technology" }, // Qualcomm
  { ticker: "ROP", sector: "Information Technology" }, // Roper Technologies
  { ticker: "SMCI", sector: "Information Technology" }, // Supermicro (Yahoo: Super Micro Computer, Inc.)
  { ticker: "SNDK", sector: "Information Technology" }, // Sandisk
  { ticker: "SNPS", sector: "Information Technology" }, // Synopsys
  { ticker: "STX", sector: "Information Technology" }, // Seagate Technology
  { ticker: "SWKS", sector: "Information Technology" }, // Skyworks Solutions
  { ticker: "TDY", sector: "Information Technology" }, // Teledyne Technologies
  { ticker: "TEL", sector: "Information Technology" }, // TE Connectivity
  { ticker: "TER", sector: "Information Technology" }, // Teradyne
  { ticker: "TRMB", sector: "Information Technology" }, // Trimble Inc.
  { ticker: "TWLO", sector: "Information Technology" }, // Twilio
  { ticker: "TXN", sector: "Information Technology" }, // Texas Instruments
  { ticker: "TYL", sector: "Information Technology" }, // Tyler Technologies
  { ticker: "VRSN", sector: "Information Technology" }, // Verisign
  { ticker: "WDAY", sector: "Information Technology" }, // Workday, Inc.
  { ticker: "WDC", sector: "Information Technology" }, // Western Digital
  { ticker: "ZBRA", sector: "Information Technology" }, // Zebra Technologies
  // ── Materials ──
  { ticker: "ALB", sector: "Materials" }, // Albemarle Corporation
  { ticker: "AMCR", sector: "Materials" }, // Amcor
  { ticker: "APD", sector: "Materials" }, // Air Products
  { ticker: "AVY", sector: "Materials" }, // Avery Dennison
  { ticker: "BALL", sector: "Materials" }, // Ball Corporation
  { ticker: "CF", sector: "Materials" }, // CF Industries
  { ticker: "CRH", sector: "Materials" }, // CRH plc
  { ticker: "DOW", sector: "Materials" }, // Dow Inc.
  { ticker: "ECL", sector: "Materials" }, // Ecolab
  { ticker: "FCX", sector: "Materials" }, // Freeport-McMoRan
  { ticker: "IFF", sector: "Materials" }, // International Flavors & Fragrances
  { ticker: "IP", sector: "Materials" }, // International Paper
  { ticker: "LIN", sector: "Materials" }, // Linde plc
  { ticker: "LYB", sector: "Materials" }, // LyondellBasell
  { ticker: "MLM", sector: "Materials" }, // Martin Marietta Materials
  { ticker: "MOS", sector: "Materials" }, // Mosaic Company (The)
  { ticker: "NEM", sector: "Materials" }, // Newmont
  { ticker: "NUE", sector: "Materials" }, // Nucor
  { ticker: "PKG", sector: "Materials" }, // Packaging Corporation of America
  { ticker: "PPG", sector: "Materials" }, // PPG Industries
  { ticker: "SHW", sector: "Materials" }, // Sherwin-Williams
  { ticker: "STLD", sector: "Materials" }, // Steel Dynamics
  { ticker: "SW", sector: "Materials" }, // Smurfit Westrock
  { ticker: "VMC", sector: "Materials" }, // Vulcan Materials Company
  // ── Real Estate ──
  { ticker: "AMT", sector: "Real Estate" }, // American Tower
  { ticker: "ARE", sector: "Real Estate" }, // Alexandria Real Estate Equities
  { ticker: "BXP", sector: "Real Estate" }, // BXP, Inc.
  { ticker: "CBRE", sector: "Real Estate" }, // CBRE Group
  { ticker: "CCI", sector: "Real Estate" }, // Crown Castle
  { ticker: "CPT", sector: "Real Estate" }, // Camden Property Trust
  { ticker: "CSGP", sector: "Real Estate" }, // CoStar Group
  { ticker: "DLR", sector: "Real Estate" }, // Digital Realty
  { ticker: "DOC", sector: "Real Estate" }, // Healthpeak Properties
  { ticker: "EQIX", sector: "Real Estate" }, // Equinix
  { ticker: "ESS", sector: "Real Estate" }, // Essex Property Trust
  { ticker: "EXR", sector: "Real Estate" }, // Extra Space Storage
  { ticker: "FRT", sector: "Real Estate" }, // Federal Realty Investment Trust
  { ticker: "HST", sector: "Real Estate" }, // Host Hotels & Resorts
  { ticker: "INVH", sector: "Real Estate" }, // Invitation Homes
  { ticker: "IRM", sector: "Real Estate" }, // Iron Mountain
  { ticker: "KIM", sector: "Real Estate" }, // Kimco Realty
  { ticker: "MAA", sector: "Real Estate" }, // Mid-America Apartment Communities
  { ticker: "O", sector: "Real Estate" }, // Realty Income
  { ticker: "PLD", sector: "Real Estate" }, // Prologis
  { ticker: "PSA", sector: "Real Estate" }, // Public Storage
  { ticker: "REG", sector: "Real Estate" }, // Regency Centers
  { ticker: "SBAC", sector: "Real Estate" }, // SBA Communications
  { ticker: "SPG", sector: "Real Estate" }, // Simon Property Group
  { ticker: "UDR", sector: "Real Estate" }, // UDR, Inc.
  { ticker: "VICI", sector: "Real Estate" }, // Vici Properties
  { ticker: "VMRK", sector: "Real Estate" }, // Vivmark Residential
  { ticker: "VTR", sector: "Real Estate" }, // Ventas
  { ticker: "WELL", sector: "Real Estate" }, // Welltower
  { ticker: "WY", sector: "Real Estate" }, // Weyerhaeuser
  // ── Utilities ──
  { ticker: "AEE", sector: "Utilities" }, // Ameren
  { ticker: "AEP", sector: "Utilities" }, // American Electric Power
  { ticker: "ATO", sector: "Utilities" }, // Atmos Energy
  { ticker: "AWK", sector: "Utilities" }, // American Water Works
  { ticker: "CEG", sector: "Utilities" }, // Constellation Energy
  { ticker: "CMS", sector: "Utilities" }, // CMS Energy
  { ticker: "CNP", sector: "Utilities" }, // CenterPoint Energy
  { ticker: "D", sector: "Utilities" }, // Dominion Energy
  { ticker: "DTE", sector: "Utilities" }, // DTE Energy
  { ticker: "DUK", sector: "Utilities" }, // Duke Energy
  { ticker: "ED", sector: "Utilities" }, // Consolidated Edison
  { ticker: "EIX", sector: "Utilities" }, // Edison International
  { ticker: "ES", sector: "Utilities" }, // Eversource Energy
  { ticker: "ETR", sector: "Utilities" }, // Entergy
  { ticker: "EVRG", sector: "Utilities" }, // Evergy
  { ticker: "EXC", sector: "Utilities" }, // Exelon
  { ticker: "FE", sector: "Utilities" }, // FirstEnergy
  { ticker: "LNT", sector: "Utilities" }, // Alliant Energy
  { ticker: "NEE", sector: "Utilities" }, // NextEra Energy
  { ticker: "NI", sector: "Utilities" }, // NiSource
  { ticker: "NRG", sector: "Utilities" }, // NRG Energy
  { ticker: "PCG", sector: "Utilities" }, // PG&E Corporation
  { ticker: "PEG", sector: "Utilities" }, // Public Service Enterprise Group
  { ticker: "PNW", sector: "Utilities" }, // Pinnacle West Capital
  { ticker: "PPL", sector: "Utilities" }, // PPL Corporation
  { ticker: "SO", sector: "Utilities" }, // Southern Company
  { ticker: "SRE", sector: "Utilities" }, // Sempra
  { ticker: "VST", sector: "Utilities" }, // Vistra Corp .
  { ticker: "WEC", sector: "Utilities" }, // WEC Energy Group
  { ticker: "XEL", sector: "Utilities" }, // Xcel Energy
];
