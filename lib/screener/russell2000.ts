import type { ScreenableCompany } from "@/lib/screener/cac40";

// Russell 2000 constituents: the common-stock holdings of the iShares Russell 2000 ETF
// (IWM) in its SEC Form N-PORT report for 30 September 2026. Each holding's CUSIP was
// matched to its trading symbol through the SEC's fails-to-deliver files (holdings with
// no US CUSIP through Yahoo's ISIN search). Sectors: GICS where an S&P list gives one,
// else the previous list's, else Yahoo's profile; Yahoo's sector takes precedence at
// screening time.
// Every ticker was checked on Yahoo Finance on 5 December 2026 and kept only if it
// had traded in the previous two weeks.
export const RUSSELL2000_COMPANIES: ScreenableCompany[] = [
  // ── Communication Services ──
  { ticker: "ADV", sector: "Communication Services" }, // Advantage Solutions, Inc.
  { ticker: "AMC", sector: "Communication Services" }, // AMC Entertainment Holdings, Inc.
  { ticker: "AMCX", sector: "Communication Services" }, // AMC Global Media, Inc.
  { ticker: "ANGI", sector: "Communication Services" }, // Angi, Inc.
  { ticker: "ATEX", sector: "Communication Services" }, // Anterix, Inc.
  { ticker: "ATNI", sector: "Communication Services" }, // ATN International, Inc.
  { ticker: "BAND", sector: "Communication Services" }, // Bandwidth, Inc.
  { ticker: "BATRA", sector: "Communication Services" }, // Atlanta Braves Holdings, Inc.
  { ticker: "BATRK", sector: "Communication Services" }, // Atlanta Braves Holdings, Inc.
  { ticker: "BMBL", sector: "Communication Services" }, // Bumble, Inc.
  { ticker: "BOC", sector: "Communication Services" }, // Boston Omaha Corp.
  { ticker: "CABO", sector: "Communication Services" }, // Cable One, Inc.
  { ticker: "CARG", sector: "Communication Services" }, // Cargurus, Inc.
  { ticker: "CARS", sector: "Communication Services" }, // Cars.com, Inc.
  { ticker: "CCOI", sector: "Communication Services" }, // Cogent Communications Holdings, Inc.
  { ticker: "CNK", sector: "Communication Services" }, // Cinemark Holdings, Inc.
  { ticker: "CURI", sector: "Communication Services" }, // CuriosityStream, Inc.
  { ticker: "DIBS", sector: "Communication Services" }, // 1stdibs.com, Inc.
  { ticker: "DJT", sector: "Communication Services" }, // Trump Media & Technology Group Corp.
  { ticker: "DV", sector: "Communication Services" }, // DoubleVerify Holdings, Inc.
  { ticker: "EVC", sector: "Communication Services" }, // Entravision Communications Corp.
  { ticker: "EVER", sector: "Communication Services" }, // EverQuote, Inc.
  { ticker: "FUBO", sector: "Communication Services" }, // fuboTV, Inc.
  { ticker: "GLIBA", sector: "Communication Services" }, // Liberty Capital Corp.
  { ticker: "GLIBK", sector: "Communication Services" }, // Liberty Capital Corp.
  { ticker: "GOGO", sector: "Communication Services" }, // Gogo, Inc.
  { ticker: "GRND", sector: "Communication Services" }, // Grindr, Inc.
  { ticker: "GTN", sector: "Communication Services" }, // Gray Media, Inc.
  { ticker: "IBTA", sector: "Communication Services" }, // Ibotta, Inc.
  { ticker: "IDT", sector: "Communication Services" }, // IDT Corp.
  { ticker: "IHRT", sector: "Communication Services" }, // iHeartMedia, Inc.
  { ticker: "IMAX", sector: "Communication Services" }, // IMAX Corp.
  { ticker: "KVHI", sector: "Communication Services" }, // KVH Industries, Inc.
  { ticker: "LEE", sector: "Communication Services" }, // Lee Enterprises, Inc.
  { ticker: "LFTO", sector: "Communication Services" }, // Liftoff Mobile, Inc.
  { ticker: "LILA", sector: "Communication Services" }, // Liberty Latin America Ltd.
  { ticker: "LILAK", sector: "Communication Services" }, // Liberty Latin America Ltd.
  { ticker: "LION", sector: "Communication Services" }, // Lionsgate Studios Corp.
  { ticker: "LUMN", sector: "Communication Services" }, // Lumen Technologies, Inc.
  { ticker: "MAX", sector: "Communication Services" }, // MediaAlpha, Inc.
  { ticker: "MCS", sector: "Communication Services" }, // Marcus Corp. (The)
  { ticker: "MGNI", sector: "Communication Services" }, // Magnite, Inc.
  { ticker: "MSGE", sector: "Communication Services" }, // Madison Square Garden Entertainment Corp.
  { ticker: "NCMI", sector: "Communication Services" }, // National CineMedia, Inc.
  { ticker: "NEXN", sector: "Communication Services" }, // Nexxen International Ltd.
  { ticker: "NMAX", sector: "Communication Services" }, // Newsmax, Inc.
  { ticker: "NXDR", sector: "Communication Services" }, // Nextdoor Holdings, Inc.
  { ticker: "OPTU", sector: "Communication Services" }, // Optimum Communications, Inc.
  { ticker: "PLTK", sector: "Communication Services" }, // Playtika Holding Corp.
  { ticker: "PUBM", sector: "Communication Services" }, // PubMatic, Inc.
  { ticker: "QNST", sector: "Communication Services" }, // QuinStreet, Inc.
  { ticker: "RSVR", sector: "Communication Services" }, // Reservoir Media, Inc.
  { ticker: "RUM", sector: "Communication Services" }, // RUM Group, Inc.
  { ticker: "SBGI", sector: "Communication Services" }, // Sinclair, Inc.
  { ticker: "SCHL", sector: "Communication Services" }, // Scholastic Corp.
  { ticker: "SHEN", sector: "Communication Services" }, // Shenandoah Telecommunications Co.
  { ticker: "SPHR", sector: "Communication Services" }, // Sphere Entertainment Co.
  { ticker: "SPOK", sector: "Communication Services" }, // Spok Holdings, Inc.
  { ticker: "SSP", sector: "Communication Services" }, // EW Scripps Co. (The)
  { ticker: "SSTK", sector: "Communication Services" }, // Shutterstock, Inc.
  { ticker: "STGW", sector: "Communication Services" }, // Stagwell, Inc.
  { ticker: "STRZ", sector: "Communication Services" }, // Starz Entertainment Corp.
  { ticker: "STUB", sector: "Communication Services" }, // Stubhub Holdings, Inc.
  { ticker: "TBLA", sector: "Communication Services" }, // Taboola.com Ltd.
  { ticker: "TDAY", sector: "Communication Services" }, // USA TODAY Co., Inc.
  { ticker: "TDS", sector: "Communication Services" }, // Telephone & Data Systems, Inc.
  { ticker: "THRY", sector: "Communication Services" }, // Thryv Holdings, Inc.
  { ticker: "TRIP", sector: "Communication Services" }, // TripAdvisor, Inc.
  { ticker: "TTGT", sector: "Communication Services" }, // TechTarget, Inc.
  { ticker: "UNIT", sector: "Communication Services" }, // Uniti Group, Inc.
  { ticker: "WBTN", sector: "Communication Services" }, // Webtoon Entertainment, Inc.
  { ticker: "WLY", sector: "Communication Services" }, // John Wiley & Sons, Inc.
  { ticker: "YELP", sector: "Communication Services" }, // Yelp, Inc.
  { ticker: "ZD", sector: "Communication Services" }, // Ziff Davis, Inc.
  { ticker: "ZIP", sector: "Communication Services" }, // ZipRecruiter, Inc.
  // ── Consumer Discretionary ──
  { ticker: "AAP", sector: "Consumer Discretionary" }, // Advance Auto Parts, Inc.
  { ticker: "ABG", sector: "Consumer Discretionary" }, // Asbury Automotive Group, Inc.
  { ticker: "ACEL", sector: "Consumer Discretionary" }, // Accel Entertainment, Inc.
  { ticker: "ADNT", sector: "Consumer Discretionary" }, // Adient plc
  { ticker: "AEO", sector: "Consumer Discretionary" }, // American Eagle Outfitters, Inc.
  { ticker: "ANF", sector: "Consumer Discretionary" }, // Abercrombie & Fitch Co.
  { ticker: "APEI", sector: "Consumer Discretionary" }, // American Public Education, Inc.
  { ticker: "ARHS", sector: "Consumer Discretionary" }, // Arhaus, Inc.
  { ticker: "ARKO", sector: "Consumer Discretionary" }, // Arko Corp.
  { ticker: "ASO", sector: "Consumer Discretionary" }, // Academy Sports & Outdoors, Inc.
  { ticker: "BALY", sector: "Consumer Discretionary" }, // Bally's Corp.
  { ticker: "BBW", sector: "Consumer Discretionary" }, // Build-A-Bear Workshop, Inc.
  { ticker: "BH", sector: "Consumer Discretionary" }, // Biglari Holdings, Inc.
  { ticker: "BH-A", sector: "Consumer Discretionary" }, // Biglari Holdings, Inc.
  { ticker: "BJRI", sector: "Consumer Discretionary" }, // BJ's Restaurants, Inc.
  { ticker: "BKE", sector: "Consumer Discretionary" }, // Buckle, Inc. (The)
  { ticker: "BLMN", sector: "Consumer Discretionary" }, // Bloomin' Brands, Inc.
  { ticker: "BNED", sector: "Consumer Discretionary" }, // Barnes & Noble Education, Inc.
  { ticker: "BOBS", sector: "Consumer Discretionary" }, // Bob's Discount Furniture, Inc.
  { ticker: "BOOT", sector: "Consumer Discretionary" }, // Boot Barn Holdings, Inc.
  { ticker: "BRCB", sector: "Consumer Discretionary" }, // Black Rock Coffee Bar, Inc.
  { ticker: "BRSL", sector: "Consumer Discretionary" }, // Brightstar Lottery plc
  { ticker: "CAKE", sector: "Consumer Discretionary" }, // Cheesecake Factory, Inc. (The)
  { ticker: "CAL", sector: "Consumer Discretionary" }, // Caleres, Inc.
  { ticker: "CALY", sector: "Consumer Discretionary" }, // Callaway Golf Co.
  { ticker: "CBRL", sector: "Consumer Discretionary" }, // Cracker Barrel Old Country Store, Inc.
  { ticker: "CCS", sector: "Consumer Discretionary" }, // Century Communities, Inc.
  { ticker: "CHPT", sector: "Consumer Discretionary" }, // ChargePoint Holdings, Inc.
  { ticker: "COUR", sector: "Consumer Discretionary" }, // Coursera, Inc.
  { ticker: "CPRI", sector: "Consumer Discretionary" }, // Capri Holdings Ltd.
  { ticker: "CPS", sector: "Consumer Discretionary" }, // Cooper-Standard Holdings, Inc.
  { ticker: "CRCT", sector: "Consumer Discretionary" }, // Cricut, Inc.
  { ticker: "CRI", sector: "Consumer Discretionary" }, // Carter's, Inc.
  { ticker: "CSV", sector: "Consumer Discretionary" }, // Carriage Services, Inc.
  { ticker: "CTRN", sector: "Consumer Discretionary" }, // Citi Trends, Inc.
  { ticker: "CURV", sector: "Consumer Discretionary" }, // Torrid Holdings, Inc.
  { ticker: "CVCO", sector: "Consumer Discretionary" }, // Cavco Industries, Inc.
  { ticker: "CVEO", sector: "Consumer Discretionary" }, // Civeo Corp.
  { ticker: "CVGI", sector: "Consumer Discretionary" }, // Commercial Vehicle Group, Inc.
  { ticker: "CVSA", sector: "Consumer Discretionary" }, // Covista, Inc.
  { ticker: "CWH", sector: "Consumer Discretionary" }, // Camping World Holdings, Inc.
  { ticker: "DAN", sector: "Consumer Discretionary" }, // Dana, Inc.
  { ticker: "DBI", sector: "Consumer Discretionary" }, // Designer Brands, Inc.
  { ticker: "DCH", sector: "Consumer Discretionary" }, // Dauch Corp.
  { ticker: "DFH", sector: "Consumer Discretionary" }, // Dream Finders Homes, Inc.
  { ticker: "DIN", sector: "Consumer Discretionary" }, // Dine Brands Global, Inc.
  { ticker: "DNUT", sector: "Consumer Discretionary" }, // Krispy Kreme, Inc.
  { ticker: "DORM", sector: "Consumer Discretionary" }, // Dorman Products, Inc.
  { ticker: "DRVN", sector: "Consumer Discretionary" }, // Driven Brands Holdings, Inc.
  { ticker: "EAT", sector: "Consumer Discretionary" }, // Brinker International, Inc.
  { ticker: "ELA", sector: "Consumer Discretionary" }, // Envela Corp.
  { ticker: "ESCA", sector: "Consumer Discretionary" }, // Escalade, Inc.
  { ticker: "ETD", sector: "Consumer Discretionary" }, // Ethan Allen Interiors, Inc.
  { ticker: "EVGO", sector: "Consumer Discretionary" }, // EVgo, Inc.
  { ticker: "EYE", sector: "Consumer Discretionary" }, // National Vision Holdings, Inc.
  { ticker: "FIGS", sector: "Consumer Discretionary" }, // Figs, Inc.
  { ticker: "FLWS", sector: "Consumer Discretionary" }, // 1-800-Flowers.com, Inc.
  { ticker: "FLXS", sector: "Consumer Discretionary" }, // Flexsteel Industries, Inc.
  { ticker: "FNKO", sector: "Consumer Discretionary" }, // Funko, Inc.
  { ticker: "FOSL", sector: "Consumer Discretionary" }, // Fossil Group, Inc.
  { ticker: "FOXF", sector: "Consumer Discretionary" }, // Fox Factory Holding Corp.
  { ticker: "FTDR", sector: "Consumer Discretionary" }, // Frontdoor, Inc.
  { ticker: "FUN", sector: "Consumer Discretionary" }, // Six Flags Entertainment Corp.
  { ticker: "FWRG", sector: "Consumer Discretionary" }, // First Watch Restaurant Group, Inc.
  { ticker: "GCO", sector: "Consumer Discretionary" }, // Genesco, Inc.
  { ticker: "GCT", sector: "Consumer Discretionary" }, // GigaCloud Technology, Inc.
  { ticker: "GEF-B", sector: "Consumer Discretionary" }, // Greif, Inc.
  { ticker: "GENI", sector: "Consumer Discretionary" }, // Genius Sports Ltd.
  { ticker: "GHC", sector: "Consumer Discretionary" }, // Graham Holdings Co.
  { ticker: "GIII", sector: "Consumer Discretionary" }, // G-III Apparel Group Ltd.
  { ticker: "GOLD", sector: "Consumer Discretionary" }, // Gold.com, Inc.
  { ticker: "GOLF", sector: "Consumer Discretionary" }, // Acushnet Holdings Corp.
  { ticker: "GPI", sector: "Consumer Discretionary" }, // Group 1 Automotive, Inc.
  { ticker: "GRBK", sector: "Consumer Discretionary" }, // Green Brick Partners, Inc.
  { ticker: "GRPN", sector: "Consumer Discretionary" }, // Groupon, Inc.
  { ticker: "GT", sector: "Consumer Discretionary" }, // Goodyear Tire & Rubber Co. (The)
  { ticker: "GTX", sector: "Consumer Discretionary" }, // Garrett Motion, Inc.
  { ticker: "HBB", sector: "Consumer Discretionary" }, // Hamilton Beach Brands Holding Co.
  { ticker: "HELE", sector: "Consumer Discretionary" }, // Helen of Troy Ltd.
  { ticker: "HGV", sector: "Consumer Discretionary" }, // Hilton Grand Vacations, Inc.
  { ticker: "HLLY", sector: "Consumer Discretionary" }, // Holley, Inc.
  { ticker: "HOG", sector: "Consumer Discretionary" }, // Harley-Davidson, Inc.
  { ticker: "HOV", sector: "Consumer Discretionary" }, // Hovnanian Enterprises, Inc.
  { ticker: "HVT", sector: "Consumer Discretionary" }, // Haverty Furniture Cos., Inc.
  { ticker: "HZO", sector: "Consumer Discretionary" }, // MarineMax, Inc.
  { ticker: "IBP", sector: "Consumer Discretionary" }, // Installed Building Products, Inc.
  { ticker: "INSE", sector: "Consumer Discretionary" }, // Inspired Entertainment, Inc.
  { ticker: "JACK", sector: "Consumer Discretionary" }, // Jack in the Box, Inc.
  { ticker: "JAKK", sector: "Consumer Discretionary" }, // JAKKS Pacific, Inc.
  { ticker: "JILL", sector: "Consumer Discretionary" }, // J Jill, Inc.
  { ticker: "JOUT", sector: "Consumer Discretionary" }, // Johnson Outdoors, Inc.
  { ticker: "KBH", sector: "Consumer Discretionary" }, // KB Home
  { ticker: "KLC", sector: "Consumer Discretionary" }, // KinderCare Learning Cos., Inc.
  { ticker: "KRUS", sector: "Consumer Discretionary" }, // Kura Sushi USA, Inc.
  { ticker: "KSS", sector: "Consumer Discretionary" }, // Kohl's Corp.
  { ticker: "KTB", sector: "Consumer Discretionary" }, // Kontoor Brands, Inc.
  { ticker: "LAUR", sector: "Consumer Discretionary" }, // Laureate Education, Inc.
  { ticker: "LCID", sector: "Consumer Discretionary" }, // Lucid Group, Inc.
  { ticker: "LCII", sector: "Consumer Discretionary" }, // LCI Industries
  { ticker: "LCUT", sector: "Consumer Discretionary" }, // Lifetime Brands, Inc.
  { ticker: "LE", sector: "Consumer Discretionary" }, // Lands' End, Inc.
  { ticker: "LEGH", sector: "Consumer Discretionary" }, // Legacy Housing Corp.
  { ticker: "LGIH", sector: "Consumer Discretionary" }, // LGI Homes, Inc.
  { ticker: "LINC", sector: "Consumer Discretionary" }, // Lincoln Educational Services Corp.
  { ticker: "LIND", sector: "Consumer Discretionary" }, // Lindblad Expeditions Holdings, Inc.
  { ticker: "LOCO", sector: "Consumer Discretionary" }, // El Pollo Loco Holdings, Inc.
  { ticker: "LOVE", sector: "Consumer Discretionary" }, // Lovesac Co. (The)
  { ticker: "LRN", sector: "Consumer Discretionary" }, // Stride, Inc.
  { ticker: "LTH", sector: "Consumer Discretionary" }, // Life Time Group Holdings, Inc.
  { ticker: "LVWR", sector: "Consumer Discretionary" }, // Livewire Group, Inc.
  { ticker: "LZB", sector: "Consumer Discretionary" }, // La-Z-Boy, Inc.
  { ticker: "MATW", sector: "Consumer Discretionary" }, // Matthews International Corp.
  { ticker: "MBUU", sector: "Consumer Discretionary" }, // Malibu Boats, Inc.
  { ticker: "MCFT", sector: "Consumer Discretionary" }, // MasterCraft Boat Holdings, Inc.
  { ticker: "MCRI", sector: "Consumer Discretionary" }, // Monarch Casino & Resort, Inc.
  { ticker: "MH", sector: "Consumer Discretionary" }, // McGraw Hill, Inc.
  { ticker: "MHO", sector: "Consumer Discretionary" }, // M/I Homes, Inc.
  { ticker: "MNRO", sector: "Consumer Discretionary" }, // Monro, Inc.
  { ticker: "MOV", sector: "Consumer Discretionary" }, // Movado Group, Inc.
  { ticker: "MPAA", sector: "Consumer Discretionary" }, // Motorcar Parts of America, Inc.
  { ticker: "MTH", sector: "Consumer Discretionary" }, // Meritage Homes Corp.
  { ticker: "NAVN", sector: "Consumer Discretionary" }, // Navan, Inc.
  { ticker: "NXH", sector: "Consumer Discretionary" }, // Neighborhood Intelligence, Inc.
  { ticker: "ONEW", sector: "Consumer Discretionary" }, // OneWater Marine, Inc.
  { ticker: "OSW", sector: "Consumer Discretionary" }, // OneSpaWorld Holdings Ltd.
  { ticker: "OXM", sector: "Consumer Discretionary" }, // Oxford Industries, Inc.
  { ticker: "PATK", sector: "Consumer Discretionary" }, // Patrick Industries, Inc.
  { ticker: "PENN", sector: "Consumer Discretionary" }, // Penn Entertainment, Inc.
  { ticker: "PHIN", sector: "Consumer Discretionary" }, // Phinia, Inc.
  { ticker: "PII", sector: "Consumer Discretionary" }, // Polaris, Inc.
  { ticker: "PLAY", sector: "Consumer Discretionary" }, // Dave & Buster's Entertainment, Inc.
  { ticker: "PLBY", sector: "Consumer Discretionary" }, // Playboy, Inc.
  { ticker: "POWW", sector: "Consumer Discretionary" }, // Outdoor Holding Co.
  { ticker: "PRDO", sector: "Consumer Discretionary" }, // Perdoceo Education Corp.
  { ticker: "PRKS", sector: "Consumer Discretionary" }, // United Parks & Resorts, Inc.
  { ticker: "PRSU", sector: "Consumer Discretionary" }, // Pursuit Attractions & Hospitality, Inc.
  { ticker: "PTLO", sector: "Consumer Discretionary" }, // Portillo's, Inc.
  { ticker: "PTON", sector: "Consumer Discretionary" }, // Peloton Interactive, Inc.
  { ticker: "PTRN", sector: "Consumer Discretionary" }, // Pattern Group, Inc.
  { ticker: "PXED", sector: "Consumer Discretionary" }, // Phoenix Education Partners, Inc.
  { ticker: "PZZA", sector: "Consumer Discretionary" }, // Papa John's International, Inc.
  { ticker: "RCKY", sector: "Consumer Discretionary" }, // Rocky Brands, Inc.
  { ticker: "RDNW", sector: "Consumer Discretionary" }, // RideNow Group, Inc.
  { ticker: "REAL", sector: "Consumer Discretionary" }, // RealReal, Inc. (The)
  { ticker: "REF", sector: "Consumer Discretionary" }, // Reformation, Inc.
  { ticker: "RENT", sector: "Consumer Discretionary" }, // Rent the Runway, Inc.
  { ticker: "RGR", sector: "Consumer Discretionary" }, // Sturm Ruger & Co., Inc.
  { ticker: "RH", sector: "Consumer Discretionary" }, // RH
  { ticker: "RICK", sector: "Consumer Discretionary" }, // RCI Hospitality Holdings, Inc.
  { ticker: "RRR", sector: "Consumer Discretionary" }, // Red Rock Resorts, Inc.
  { ticker: "RSI", sector: "Consumer Discretionary" }, // Rush Street Interactive, Inc.
  { ticker: "RVLV", sector: "Consumer Discretionary" }, // Revolve Group, Inc.
  { ticker: "SABR", sector: "Consumer Discretionary" }, // Sabre Corp.
  { ticker: "SAH", sector: "Consumer Discretionary" }, // Sonic Automotive, Inc.
  { ticker: "SBH", sector: "Consumer Discretionary" }, // Sally Beauty Holdings, Inc.
  { ticker: "SERV", sector: "Consumer Discretionary" }, // Serve Robotics, Inc.
  { ticker: "SES", sector: "Consumer Discretionary" }, // SES AI Corp.
  { ticker: "SFIX", sector: "Consumer Discretionary" }, // Stitch Fix, Inc.
  { ticker: "SG", sector: "Consumer Discretionary" }, // Sweetgreen, Inc.
  { ticker: "SGC", sector: "Consumer Discretionary" }, // Superior Group of Cos., Inc.
  { ticker: "SGHC", sector: "Consumer Discretionary" }, // Super Group SGHC Ltd.
  { ticker: "SHAK", sector: "Consumer Discretionary" }, // Shake Shack, Inc.
  { ticker: "SHOE", sector: "Consumer Discretionary" }, // Shoe Station Group, Inc.
  { ticker: "SHOO", sector: "Consumer Discretionary" }, // Steven Madden Ltd.
  { ticker: "SIG", sector: "Consumer Discretionary" }, // Signet Jewelers Ltd.
  { ticker: "SKY", sector: "Consumer Discretionary" }, // Champion Homes, Inc.
  { ticker: "SLDP", sector: "Consumer Discretionary" }, // Solid Power, Inc.
  { ticker: "SMP", sector: "Consumer Discretionary" }, // Standard Motor Products, Inc.
  { ticker: "SONO", sector: "Consumer Discretionary" }, // Sonos, Inc.
  { ticker: "SRI", sector: "Consumer Discretionary" }, // Stoneridge, Inc.
  { ticker: "STRA", sector: "Consumer Discretionary" }, // Strategic Education, Inc.
  { ticker: "STRT", sector: "Consumer Discretionary" }, // Strattec Security Corp.
  { ticker: "SVV", sector: "Consumer Discretionary" }, // Savers Value Village, Inc.
  { ticker: "SWBI", sector: "Consumer Discretionary" }, // Smith & Wesson Brands, Inc.
  { ticker: "SWIM", sector: "Consumer Discretionary" }, // Latham Group, Inc.
  { ticker: "TDUP", sector: "Consumer Discretionary" }, // ThredUp, Inc.
  { ticker: "TH", sector: "Consumer Discretionary" }, // Target Hospitality Corp.
  { ticker: "THRM", sector: "Consumer Discretionary" }, // Gentherm, Inc.
  { ticker: "TRON", sector: "Consumer Discretionary" }, // Tron, Inc.
  { ticker: "UA", sector: "Consumer Discretionary" }, // Under Armour, Inc.
  { ticker: "UAA", sector: "Consumer Discretionary" }, // Under Armour, Inc.
  { ticker: "UPBD", sector: "Consumer Discretionary" }, // Upbound Group, Inc.
  { ticker: "URBN", sector: "Consumer Discretionary" }, // Urban Outfitters, Inc.
  { ticker: "UTI", sector: "Consumer Discretionary" }, // Universal Technical Institute, Inc.
  { ticker: "VAC", sector: "Consumer Discretionary" }, // Marriott Vacations Worldwide Corp.
  { ticker: "VC", sector: "Consumer Discretionary" }, // Visteon Corp.
  { ticker: "VENU", sector: "Consumer Discretionary" }, // Venu Holding Corp.
  { ticker: "VGNT", sector: "Consumer Discretionary" }, // Versigent plc
  { ticker: "VSXY", sector: "Consumer Discretionary" }, // Victoria's Secret & Co.
  { ticker: "WEN", sector: "Consumer Discretionary" }, // Wendy's Co. (The)
  { ticker: "WEYS", sector: "Consumer Discretionary" }, // Weyco Group, Inc.
  { ticker: "WGO", sector: "Consumer Discretionary" }, // Winnebago Industries, Inc.
  { ticker: "WINA", sector: "Consumer Discretionary" }, // Winmark Corp.
  { ticker: "WOOF", sector: "Consumer Discretionary" }, // Petco Health & Wellness Co., Inc.
  { ticker: "WRBY", sector: "Consumer Discretionary" }, // Warby Parker, Inc.
  { ticker: "WWW", sector: "Consumer Discretionary" }, // Wolverine World Wide, Inc.
  { ticker: "XPEL", sector: "Consumer Discretionary" }, // XPEL, Inc.
  { ticker: "XPOF", sector: "Consumer Discretionary" }, // Xponential Fitness, Inc.
  { ticker: "ZGN", sector: "Consumer Discretionary" }, // Ermenegildo Zegna NV
  { ticker: "ZUMZ", sector: "Consumer Discretionary" }, // Zumiez, Inc.
  // ── Consumer Staples ──
  { ticker: "AFRI", sector: "Consumer Staples" }, // Forafric Global plc
  { ticker: "ALCO", sector: "Consumer Staples" }, // Alico, Inc.
  { ticker: "ANDE", sector: "Consumer Staples" }, // Andersons, Inc. (The)
  { ticker: "AVO", sector: "Consumer Staples" }, // Mission Produce, Inc.
  { ticker: "BGS", sector: "Consumer Staples" }, // B&G Foods, Inc.
  { ticker: "BRBR", sector: "Consumer Staples" }, // BellRing Brands, Inc.
  { ticker: "BRCC", sector: "Consumer Staples" }, // BRC, Inc.
  { ticker: "CALM", sector: "Consumer Staples" }, // Cal-Maine Foods, Inc.
  { ticker: "CASK", sector: "Consumer Staples" }, // MGP Ingredients, Inc. (Yahoo: Sempreon, Inc.)
  { ticker: "CENT", sector: "Consumer Staples" }, // Central Garden & Pet Co.
  { ticker: "CENTA", sector: "Consumer Staples" }, // Central Garden & Pet Co.
  { ticker: "CHEF", sector: "Consumer Staples" }, // Chefs' Warehouse, Inc. (The)
  { ticker: "COCO", sector: "Consumer Staples" }, // Vita Coco Co., Inc. (The)
  { ticker: "COTY", sector: "Consumer Staples" }, // Coty, Inc.
  { ticker: "DMC", sector: "Consumer Staples" }, // Del Monte Corp.
  { ticker: "DOLE", sector: "Consumer Staples" }, // Dole plc
  { ticker: "ENR", sector: "Consumer Staples" }, // Energizer Holdings, Inc.
  { ticker: "EPC", sector: "Consumer Staples" }, // Edgewell Personal Care Co.
  { ticker: "FIZZ", sector: "Consumer Staples" }, // National Beverage Corp.
  { ticker: "FLO", sector: "Consumer Staples" }, // Flowers Foods, Inc.
  { ticker: "GO", sector: "Consumer Staples" }, // Grocery Outlet Holding Corp.
  { ticker: "HLF", sector: "Consumer Staples" }, // Herbalife Ltd.
  { ticker: "HNST", sector: "Consumer Staples" }, // Honest Co., Inc. (The)
  { ticker: "IMKTA", sector: "Consumer Staples" }, // Ingles Markets, Inc.
  { ticker: "IPAR", sector: "Consumer Staples" }, // Interparfums, Inc.
  { ticker: "JBSS", sector: "Consumer Staples" }, // John B Sanfilippo & Son, Inc.
  { ticker: "JJSF", sector: "Consumer Staples" }, // J & J Snack Foods Corp.
  { ticker: "LMNR", sector: "Consumer Staples" }, // Limoneira Co.
  { ticker: "LWAY", sector: "Consumer Staples" }, // Lifeway Foods, Inc.
  { ticker: "MAMA", sector: "Consumer Staples" }, // Mama's Creations, Inc.
  { ticker: "MZTI", sector: "Consumer Staples" }, // Marzetti Co. (The)
  { ticker: "NAGE", sector: "Consumer Staples" }, // Niagen Bioscience, Inc.
  { ticker: "NATR", sector: "Consumer Staples" }, // Nature's Sunshine Products, Inc.
  { ticker: "NGVC", sector: "Consumer Staples" }, // Natural Grocers by Vitamin Cottage, Inc.
  { ticker: "NUS", sector: "Consumer Staples" }, // Nu Skin Enterprises, Inc.
  { ticker: "NWL", sector: "Consumer Staples" }, // Newell Brands, Inc.
  { ticker: "ODC", sector: "Consumer Staples" }, // Oil-Dri Corp. of America
  { ticker: "ODD", sector: "Consumer Staples" }, // Oddity Tech Ltd.
  { ticker: "OFRM", sector: "Consumer Staples" }, // Once Upon a Farm PBC
  { ticker: "PSMT", sector: "Consumer Staples" }, // PriceSmart, Inc.
  { ticker: "SAM", sector: "Consumer Staples" }, // Boston Beer Co., Inc. (The)
  { ticker: "SENEA", sector: "Consumer Staples" }, // Seneca Foods Corp.
  { ticker: "SMPL", sector: "Consumer Staples" }, // Simply Good Foods Co. (The)
  { ticker: "SPB", sector: "Consumer Staples" }, // Spectrum Brands Holdings, Inc.
  { ticker: "SUJA", sector: "Consumer Staples" }, // Suja Life, Inc.
  { ticker: "TPB", sector: "Consumer Staples" }, // Turning Point Brands, Inc.
  { ticker: "UNFI", sector: "Consumer Staples" }, // United Natural Foods, Inc.
  { ticker: "USNA", sector: "Consumer Staples" }, // USANA Health Sciences, Inc.
  { ticker: "UVV", sector: "Consumer Staples" }, // Universal Corp.
  { ticker: "VITL", sector: "Consumer Staples" }, // Vital Farms, Inc.
  { ticker: "VLGEA", sector: "Consumer Staples" }, // Village Super Market, Inc.
  { ticker: "WDFC", sector: "Consumer Staples" }, // WD-40 Co.
  { ticker: "WEST", sector: "Consumer Staples" }, // Westrock Coffee Co.
  { ticker: "WMK", sector: "Consumer Staples" }, // Weis Markets, Inc.
  { ticker: "YSWY", sector: "Consumer Staples" }, // Yesway, Inc.
  // ── Energy ──
  { ticker: "ACDC", sector: "Energy" }, // ProFrac Holding Corp.
  { ticker: "AESI", sector: "Energy" }, // Atlas Energy Solutions, Inc.
  { ticker: "AMPY", sector: "Energy" }, // Amplify Energy Corp.
  { ticker: "APC", sector: "Energy" }, // ARKO Petroleum Corp.
  { ticker: "AROC", sector: "Energy" }, // Archrock, Inc.
  { ticker: "ASC", sector: "Energy" }, // Ardmore Shipping Corp.
  { ticker: "BKV", sector: "Energy" }, // BKV Corp.
  { ticker: "BORR", sector: "Energy" }, // Borr Drilling Ltd.
  { ticker: "BTU", sector: "Energy" }, // Peabody Energy Corp.
  { ticker: "CLB", sector: "Energy" }, // Core Laboratories, Inc.
  { ticker: "CLMT", sector: "Energy" }, // Calumet, Inc.
  { ticker: "CLNE", sector: "Energy" }, // Clean Energy Fuels Corp.
  { ticker: "CNR", sector: "Energy" }, // Core Natural Resources, Inc.
  { ticker: "CNX", sector: "Energy" }, // CNX Resources Corp.
  { ticker: "CRC", sector: "Energy" }, // California Resources Corp.
  { ticker: "CRGY", sector: "Energy" }, // Crescent Energy, Inc.
  { ticker: "CRK", sector: "Energy" }, // Comstock Resources, Inc.
  { ticker: "CVI", sector: "Energy" }, // CVR Energy, Inc.
  { ticker: "DEC", sector: "Energy" }, // Diversified Energy Co.
  { ticker: "DHT", sector: "Energy" }, // DHT Holdings, Inc.
  { ticker: "DK", sector: "Energy" }, // Delek US Holdings, Inc.
  { ticker: "EE", sector: "Energy" }, // Excelerate Energy, Inc.
  { ticker: "EGY", sector: "Energy" }, // VAALCO Energy, Inc.
  { ticker: "EPM", sector: "Energy" }, // Evolution Petroleum Corp.
  { ticker: "EPSN", sector: "Energy" }, // Epsilon Energy Ltd.
  { ticker: "ESOA", sector: "Energy" }, // Energy Services of America Corp.
  { ticker: "EU", sector: "Energy" }, // Encore Energy Corp.
  { ticker: "FET", sector: "Energy" }, // Forum Energy Technologies, Inc.
  { ticker: "FF", sector: "Energy" }, // FutureFuel Corp.
  { ticker: "FLNG", sector: "Energy" }, // FLEX LNG Ltd.
  { ticker: "FLOC", sector: "Energy" }, // Flowco Holdings, Inc.
  { ticker: "GEVO", sector: "Energy" }, // Gevo, Inc.
  { ticker: "GLNG", sector: "Energy" }, // Golar LNG Ltd.
  { ticker: "GPOR", sector: "Energy" }, // Gulfport Energy Corp.
  { ticker: "GPRE", sector: "Energy" }, // Green Plains, Inc.
  { ticker: "GRNT", sector: "Energy" }, // Granite Ridge Resources, Inc.
  { ticker: "HMH", sector: "Energy" }, // HMH Holding, Inc.
  { ticker: "HP", sector: "Energy" }, // Helmerich & Payne, Inc.
  { ticker: "HPK", sector: "Energy" }, // HighPeak Energy, Inc.
  { ticker: "INR", sector: "Energy" }, // Infinity Natural Resources, Inc.
  { ticker: "INSW", sector: "Energy" }, // International Seaways, Inc.
  { ticker: "INVX", sector: "Energy" }, // Innovex International, Inc.
  { ticker: "KGEI", sector: "Energy" }, // Kolibri Global Energy, Inc.
  { ticker: "KGS", sector: "Energy" }, // Kodiak Gas Services, Inc.
  { ticker: "KNTK", sector: "Energy" }, // Kinetik Holdings, Inc.
  { ticker: "KOS", sector: "Energy" }, // Kosmos Energy Ltd.
  { ticker: "LBRT", sector: "Energy" }, // Liberty Energy, Inc.
  { ticker: "LEU", sector: "Energy" }, // Centrus Energy Corp.
  { ticker: "LPG", sector: "Energy" }, // Dorian LPG Ltd.
  { ticker: "LTBR", sector: "Energy" }, // Lightbridge Corp.
  { ticker: "MGY", sector: "Energy" }, // Magnolia Oil & Gas Corp.
  { ticker: "MUR", sector: "Energy" }, // Murphy Oil Corp.
  { ticker: "NAT", sector: "Energy" }, // Nordic American Tankers Ltd.
  { ticker: "NBR", sector: "Energy" }, // Nabors Industries Ltd.
  { ticker: "NC", sector: "Energy" }, // NACCO Industries, Inc.
  { ticker: "NE", sector: "Energy" }, // Noble Corp. plc
  { ticker: "NESR", sector: "Energy" }, // National Energy Services Reunited Corp.
  { ticker: "NEXT", sector: "Energy" }, // NextDecade Corp.
  { ticker: "NGS", sector: "Energy" }, // Natural Gas Services Group, Inc.
  { ticker: "NOG", sector: "Energy" }, // Northern Oil & Gas, Inc.
  { ticker: "NVGS", sector: "Energy" }, // Navigator Holdings Ltd.
  { ticker: "OII", sector: "Energy" }, // Oceaneering International, Inc.
  { ticker: "OIS", sector: "Energy" }, // Oil States International, Inc.
  { ticker: "OPAL", sector: "Energy" }, // OPAL Fuels, Inc.
  { ticker: "PARR", sector: "Energy" }, // Par Pacific Holdings, Inc.
  { ticker: "PBF", sector: "Energy" }, // PBF Energy, Inc.
  { ticker: "PNRG", sector: "Energy" }, // PrimeEnergy Resources Corp.
  { ticker: "PTEN", sector: "Energy" }, // Patterson-UTI Energy, Inc.
  { ticker: "PUMP", sector: "Energy" }, // ProPetro Holding Corp.
  { ticker: "REI", sector: "Energy" }, // Ring Energy, Inc.
  { ticker: "REPX", sector: "Energy" }, // Riley Exploration Permian, Inc.
  { ticker: "RES", sector: "Energy" }, // RPC, Inc.
  { ticker: "REX", sector: "Energy" }, // REX American Resources Corp.
  { ticker: "RIG", sector: "Energy" }, // Transocean Ltd.
  { ticker: "RNGR", sector: "Energy" }, // Ranger Energy Services, Inc.
  { ticker: "SD", sector: "Energy" }, // SandRidge Energy, Inc.
  { ticker: "SDRL", sector: "Energy" }, // Seadrill Ltd.
  { ticker: "SEI", sector: "Energy" }, // Solaris Energy Infrastructure, Inc.
  { ticker: "SFL", sector: "Energy" }, // SFL Corp. Ltd.
  { ticker: "SM", sector: "Energy" }, // SM Energy Co.
  { ticker: "SMC", sector: "Energy" }, // Summit Midstream Corp.
  { ticker: "SMHI", sector: "Energy" }, // SEACOR Marine Holdings, Inc.
  { ticker: "SND", sector: "Energy" }, // Smart Sand, Inc.
  { ticker: "SOC", sector: "Energy" }, // Sable Offshore Corp.
  { ticker: "STNG", sector: "Energy" }, // Scorpio Tankers, Inc.
  { ticker: "TALO", sector: "Energy" }, // Talos Energy, Inc.
  { ticker: "TDW", sector: "Energy" }, // Tidewater, Inc.
  { ticker: "TK", sector: "Energy" }, // Teekay Corp. Ltd.
  { ticker: "TNK", sector: "Energy" }, // Teekay Tankers Ltd.
  { ticker: "TTI", sector: "Energy" }, // TETRA Technologies, Inc.
  { ticker: "UEC", sector: "Energy" }, // Uranium Energy Corp.
  { ticker: "URG", sector: "Energy" }, // Ur-Energy, Inc.
  { ticker: "UUUU", sector: "Energy" }, // Energy Fuels, Inc.
  { ticker: "VAL", sector: "Energy" }, // Valaris Ltd.
  { ticker: "VTOL", sector: "Energy" }, // Bristow Group, Inc.
  { ticker: "VTS", sector: "Energy" }, // Vitesse Energy, Inc.
  { ticker: "VUECF", sector: "Energy" }, // Verdera Energy Corp.
  { ticker: "WHD", sector: "Energy" }, // Cactus, Inc.
  { ticker: "WHK", sector: "Energy" }, // WhiteHawk Minerals Corp.
  { ticker: "WKC", sector: "Energy" }, // World Kinect Corp.
  { ticker: "WTI", sector: "Energy" }, // W&T Offshore, Inc.
  { ticker: "WTTR", sector: "Energy" }, // Select Water Solutions, Inc.
  { ticker: "XPRO", sector: "Energy" }, // Expro Ltd.
  // ── Financials ──
  { ticker: "AAMI", sector: "Financials" }, // Acadian Asset Management, Inc.
  { ticker: "ABCB", sector: "Financials" }, // Ameris Bancorp
  { ticker: "ABR", sector: "Financials" }, // Arbor Realty Trust, Inc.
  { ticker: "ABX", sector: "Financials" }, // Abacus Global Management, Inc.
  { ticker: "ACIC", sector: "Financials" }, // American Coastal Insurance Corp.
  { ticker: "ACNB", sector: "Financials" }, // ACNB Corp.
  { ticker: "ACR", sector: "Financials" }, // ACRES Commercial Realty Corp.
  { ticker: "ACRE", sector: "Financials" }, // Ares Commercial Real Estate Corp.
  { ticker: "ACT", sector: "Financials" }, // Enact Holdings, Inc.
  { ticker: "ACTG", sector: "Financials" }, // Acacia Research Corp.
  { ticker: "ADAM", sector: "Financials" }, // Adamas Trust, Inc.
  { ticker: "AGM", sector: "Financials" }, // Federal Agricultural Mortgage Corp.
  { ticker: "AII", sector: "Financials" }, // American Integrity Insurance Group, Inc.
  { ticker: "ALRS", sector: "Financials" }, // Alerus Financial Corp.
  { ticker: "ALTI", sector: "Financials" }, // AlTi Global, Inc.
  { ticker: "AMAL", sector: "Financials" }, // Amalgamated Financial Corp.
  { ticker: "AMSF", sector: "Financials" }, // AMERISAFE, Inc.
  { ticker: "AMTB", sector: "Financials" }, // Amerant Bancorp, Inc.
  { ticker: "AOMR", sector: "Financials" }, // Angel Oak Mortgage REIT, Inc.
  { ticker: "APAM", sector: "Financials" }, // Artisan Partners Asset Management, Inc.
  { ticker: "AROW", sector: "Financials" }, // Arrow Financial Corp.
  { ticker: "ARR", sector: "Financials" }, // ARMOUR Residential REIT, Inc.
  { ticker: "ARX", sector: "Financials" }, // Accelerant Holdings
  { ticker: "ASB", sector: "Financials" }, // Associated Banc-Corp.
  { ticker: "ASIC", sector: "Financials" }, // Ategrity Specialty Holdings LLC
  { ticker: "ATLC", sector: "Financials" }, // Atlanticus Holdings Corp.
  { ticker: "ATLO", sector: "Financials" }, // Ames National Corp.
  { ticker: "AUB", sector: "Financials" }, // Atlantic Union Bankshares Corp.
  { ticker: "AVBC", sector: "Financials" }, // Avidia Bancorp, Inc.
  { ticker: "AVBH", sector: "Financials" }, // Avidbank Holdings, Inc.
  { ticker: "AX", sector: "Financials" }, // Axos Financial, Inc.
  { ticker: "BANC", sector: "Financials" }, // Banc of California, Inc.
  { ticker: "BANF", sector: "Financials" }, // BancFirst Corp.
  { ticker: "BANR", sector: "Financials" }, // Banner Corp.
  { ticker: "BBT", sector: "Financials" }, // Beacon Financial Corp.
  { ticker: "BCAL", sector: "Financials" }, // California Bancorp
  { ticker: "BCBP", sector: "Financials" }, // BCB Bancorp, Inc.
  { ticker: "BCML", sector: "Financials" }, // BayCom Corp.
  { ticker: "BETR", sector: "Financials" }, // Better Home & Finance Holding Co.
  { ticker: "BFC", sector: "Financials" }, // Bank First Corp.
  { ticker: "BFH", sector: "Financials" }, // Bread Financial Holdings, Inc.
  { ticker: "BFST", sector: "Financials" }, // Business First Bancshares, Inc.
  { ticker: "BGC", sector: "Financials" }, // BGC Group, Inc.
  { ticker: "BHB", sector: "Financials" }, // Bar Harbor Bankshares
  { ticker: "BHRB", sector: "Financials" }, // Burke & Herbert Financial Services Corp.
  { ticker: "BKKT", sector: "Financials" }, // Bakkt, Inc.
  { ticker: "BKU", sector: "Financials" }, // BankUnited, Inc.
  { ticker: "BLX", sector: "Financials" }, // Bladex, Inc.
  { ticker: "BMRC", sector: "Financials" }, // Bank of Marin Bancorp
  { ticker: "BOH", sector: "Financials" }, // Bank of Hawaii Corp.
  { ticker: "BOW", sector: "Financials" }, // Bowhead Specialty Holdings, Inc.
  { ticker: "BPRN", sector: "Financials" }, // Princeton Bancorp, Inc.
  { ticker: "BRBS", sector: "Financials" }, // Blue Ridge Bankshares, Inc.
  { ticker: "BRSP", sector: "Financials" }, // BrightSpire Capital, Inc.
  { ticker: "BSRR", sector: "Financials" }, // Sierra Bancorp
  { ticker: "BSVN", sector: "Financials" }, // Bank7 Corp.
  { ticker: "BULL", sector: "Financials" }, // Webull Corp.
  { ticker: "BUR", sector: "Financials" }, // Burford Capital Ltd.
  { ticker: "BUSE", sector: "Financials" }, // First Busey Corp.
  { ticker: "BVFL", sector: "Financials" }, // BV Financial, Inc.
  { ticker: "BWB", sector: "Financials" }, // Bridgewater Bancshares, Inc.
  { ticker: "BWFG", sector: "Financials" }, // Bankwell Financial Group, Inc.
  { ticker: "BWIN", sector: "Financials" }, // Baldwin Insurance Group, Inc. (The)
  { ticker: "BXMT", sector: "Financials" }, // Blackstone Mortgage Trust, Inc.
  { ticker: "BY", sector: "Financials" }, // Byline Bancorp, Inc.
  { ticker: "CAC", sector: "Financials" }, // Camden National Corp.
  { ticker: "CARE", sector: "Financials" }, // Carter Bankshares, Inc.
  { ticker: "CASH", sector: "Financials" }, // Pathward Financial, Inc.
  { ticker: "CASS", sector: "Financials" }, // Cass Information Systems, Inc.
  { ticker: "CATY", sector: "Financials" }, // Cathay General Bancorp
  { ticker: "CBAN", sector: "Financials" }, // Colony Bankcorp, Inc.
  { ticker: "CBFV", sector: "Financials" }, // CB Financial Services, Inc.
  { ticker: "CBK", sector: "Financials" }, // Commercial Bancgroup, Inc.
  { ticker: "CBNA", sector: "Financials" }, // Chain Bridge Bancorp, Inc.
  { ticker: "CBNK", sector: "Financials" }, // Capital Bancorp, Inc.
  { ticker: "CBU", sector: "Financials" }, // Community Financial System, Inc.
  { ticker: "CCB", sector: "Financials" }, // Coastal Financial Corp.
  { ticker: "CCBG", sector: "Financials" }, // Capital City Bank Group, Inc.
  { ticker: "CCNE", sector: "Financials" }, // CNB Financial Corp.
  { ticker: "CFBK", sector: "Financials" }, // CF Bankshares, Inc.
  { ticker: "CFFI", sector: "Financials" }, // C&F Financial Corp.
  { ticker: "CFFN", sector: "Financials" }, // Capitol Federal Financial, Inc.
  { ticker: "CHCO", sector: "Financials" }, // City Holding Co.
  { ticker: "CHMG", sector: "Financials" }, // Chemung Financial Corp.
  { ticker: "CIA", sector: "Financials" }, // Citizens, Inc.
  { ticker: "CIM", sector: "Financials" }, // Chimera Investment Corp.
  { ticker: "CIVB", sector: "Financials" }, // Civista Bancshares, Inc.
  { ticker: "CLBK", sector: "Financials" }, // Columbia Financial, Inc.
  { ticker: "CMTG", sector: "Financials" }, // Claros Mortgage Trust, Inc.
  { ticker: "CMTV", sector: "Financials" }, // Community Bancorp
  { ticker: "CNNE", sector: "Financials" }, // Cannae Holdings, Inc.
  { ticker: "CNO", sector: "Financials" }, // CNO Financial Group, Inc.
  { ticker: "CNOB", sector: "Financials" }, // ConnectOne Bancorp, Inc.
  { ticker: "CNS", sector: "Financials" }, // Cohen & Steers, Inc.
  { ticker: "CODI", sector: "Financials" }, // Compass Diversified Holdings
  { ticker: "COFS", sector: "Financials" }, // ChoiceOne Financial Services, Inc.
  { ticker: "COSO", sector: "Financials" }, // CoastalSouth Bancshares, Inc.
  { ticker: "CPF", sector: "Financials" }, // Central Pacific Financial Corp.
  { ticker: "CPSS", sector: "Financials" }, // Consumer Portfolio Services, Inc.
  { ticker: "CRD-A", sector: "Financials" }, // Crawford & Co.
  { ticker: "CTBI", sector: "Financials" }, // Community Trust Bancorp, Inc.
  { ticker: "CUBI", sector: "Financials" }, // Customers Bancorp, Inc.
  { ticker: "CVBF", sector: "Financials" }, // CVB Financial Corp.
  { ticker: "CWBC", sector: "Financials" }, // Community West Bancshares
  { ticker: "CZFS", sector: "Financials" }, // Citizens Financial Services, Inc.
  { ticker: "CZNC", sector: "Financials" }, // Citizens & Northern Corp.
  { ticker: "CZWI", sector: "Financials" }, // Citizens Community Bancorp, Inc.
  { ticker: "DAVE", sector: "Financials" }, // Dave, Inc.
  { ticker: "DCOM", sector: "Financials" }, // Dime Commercial Bancshares, Inc.
  { ticker: "DFIN", sector: "Financials" }, // Donnelley Financial Solutions, Inc.
  { ticker: "DGICA", sector: "Financials" }, // Donegal Group, Inc.
  { ticker: "DX", sector: "Financials" }, // Dynex Capital, Inc.
  { ticker: "EBC", sector: "Financials" }, // Eastern Bankshares, Inc.
  { ticker: "ECBK", sector: "Financials" }, // ECB Bancorp, Inc.
  { ticker: "ECPG", sector: "Financials" }, // Encore Capital Group, Inc.
  { ticker: "EFC", sector: "Financials" }, // Ellington Financial, Inc.
  { ticker: "EFSC", sector: "Financials" }, // Enterprise Financial Services Corp.
  { ticker: "EFSI", sector: "Financials" }, // Eagle Financial Services, Inc.
  { ticker: "EGBN", sector: "Financials" }, // Eagle Bancorp, Inc.
  { ticker: "EIG", sector: "Financials" }, // Employers Holdings, Inc.
  { ticker: "ENVA", sector: "Financials" }, // Enova International, Inc.
  { ticker: "EQBK", sector: "Financials" }, // Equity Bancshares, Inc.
  { ticker: "ESNT", sector: "Financials" }, // Essent Group Ltd.
  { ticker: "ESQ", sector: "Financials" }, // Esquire Financial Holdings, Inc.
  { ticker: "EVTC", sector: "Financials" }, // EVERTEC, Inc.
  { ticker: "FBIZ", sector: "Financials" }, // First Business Financial Services, Inc.
  { ticker: "FBK", sector: "Financials" }, // FB Financial Corp.
  { ticker: "FBLA", sector: "Financials" }, // FB Bancorp, Inc.
  { ticker: "FBNC", sector: "Financials" }, // First Bancorp
  { ticker: "FBP", sector: "Financials" }, // First Bancorp
  { ticker: "FBRT", sector: "Financials" }, // Franklin BSP Realty Trust, Inc.
  { ticker: "FCAP", sector: "Financials" }, // First Capital, Inc.
  { ticker: "FCBC", sector: "Financials" }, // First Community Bankshares, Inc.
  { ticker: "FCBM", sector: "Financials" }, // First Carolina Financial Services, Inc.
  { ticker: "FCCO", sector: "Financials" }, // First Community Corp.
  { ticker: "FCF", sector: "Financials" }, // First Commonwealth Financial Corp.
  { ticker: "FCFS", sector: "Financials" }, // FirstCash Holdings, Inc.
  { ticker: "FDBC", sector: "Financials" }, // Fidelity D&D Bancorp, Inc.
  { ticker: "FFBC", sector: "Financials" }, // First Financial Bancorp
  { ticker: "FFIN", sector: "Financials" }, // First Financial Bankshares, Inc.
  { ticker: "FG", sector: "Financials" }, // F&G Annuities & Life, Inc.
  { ticker: "FGBI", sector: "Financials" }, // First Guaranty Bancshares, Inc.
  { ticker: "FIBK", sector: "Financials" }, // First Interstate BancSystem, Inc.
  { ticker: "FINW", sector: "Financials" }, // Finwise Bancorp
  { ticker: "FISI", sector: "Financials" }, // Financial Institutions, Inc.
  { ticker: "FLG", sector: "Financials" }, // Flagstar Bank NA
  { ticker: "FLYW", sector: "Financials" }, // Flywire Corp.
  { ticker: "FMAO", sector: "Financials" }, // Farmers & Merchants Bancorp, Inc.
  { ticker: "FMBH", sector: "Financials" }, // First Mid Bancshares, Inc.
  { ticker: "FMNB", sector: "Financials" }, // Farmers National Banc Corp.
  { ticker: "FNLC", sector: "Financials" }, // First Bancorp, Inc. (The)
  { ticker: "FNRN", sector: "Financials" }, // First Northern Community Bancorp
  { ticker: "FOA", sector: "Financials" }, // Finance of America Cos., Inc.
  { ticker: "FRAF", sector: "Financials" }, // Franklin Financial Services Corp.
  { ticker: "FRBA", sector: "Financials" }, // First Bank
  { ticker: "FRME", sector: "Financials" }, // First Merchants Corp.
  { ticker: "FRST", sector: "Financials" }, // Primis Financial Corp.
  { ticker: "FSBC", sector: "Financials" }, // Five Star Bancorp
  { ticker: "FSBW", sector: "Financials" }, // FS Bancorp, Inc.
  { ticker: "FSUN", sector: "Financials" }, // Firstsun Capital Bancorp
  { ticker: "FULT", sector: "Financials" }, // Fulton Financial Corp.
  { ticker: "FUNC", sector: "Financials" }, // First United Corp.
  { ticker: "FVCB", sector: "Financials" }, // FVCBankcorp, Inc.
  { ticker: "FWDI", sector: "Financials" }, // Forward Industries, Inc.
  { ticker: "FXNC", sector: "Financials" }, // First National Corp.
  { ticker: "GABC", sector: "Financials" }, // German American Bancorp, Inc.
  { ticker: "GBCI", sector: "Financials" }, // Glacier Bancorp, Inc.
  { ticker: "GBFH", sector: "Financials" }, // GBank Financial Holdings, Inc.
  { ticker: "GCBC", sector: "Financials" }, // Greene County Bancorp, Inc.
  { ticker: "GCMG", sector: "Financials" }, // GCM Grosvenor, Inc.
  { ticker: "GDOT", sector: "Financials" }, // Green Dot Corp.
  { ticker: "GEMI", sector: "Financials" }, // Gemini Space Station, Inc.
  { ticker: "GLRE", sector: "Financials" }, // Greenlight Capital Re Ltd.
  { ticker: "GNW", sector: "Financials" }, // Genworth Financial, Inc.
  { ticker: "GSBC", sector: "Financials" }, // Great Southern Bancorp, Inc.
  { ticker: "GSHD", sector: "Financials" }, // Goosehead Insurance, Inc.
  { ticker: "HAFC", sector: "Financials" }, // Hanmi Financial Corp.
  { ticker: "HAPN", sector: "Financials" }, // Happen, Inc.
  { ticker: "HASI", sector: "Financials" }, // Hannon Armstrong Sustainable Infrastructure Capital, Inc.
  { ticker: "HBCP", sector: "Financials" }, // Home Bancorp, Inc.
  { ticker: "HBNC", sector: "Financials" }, // Horizon Bancorp, Inc.
  { ticker: "HBT", sector: "Financials" }, // HBT Financial, Inc.
  { ticker: "HCI", sector: "Financials" }, // HCI Group, Inc.
  { ticker: "HFWA", sector: "Financials" }, // Heritage Financial Corp.
  { ticker: "HG", sector: "Financials" }, // Hamilton Insurance Group Ltd.
  { ticker: "HIFS", sector: "Financials" }, // Hingham Institution for Savings (The)
  { ticker: "HIPO", sector: "Financials" }, // Hippo Holdings, Inc.
  { ticker: "HMN", sector: "Financials" }, // Horace Mann Educators Corp.
  { ticker: "HNVR", sector: "Financials" }, // Hanover Bancorp, Inc.
  { ticker: "HOMB", sector: "Financials" }, // Home BancShares, Inc.
  { ticker: "HOPE", sector: "Financials" }, // Hope Bancorp, Inc.
  { ticker: "HRTG", sector: "Financials" }, // Heritage Insurance Holdings, Inc.
  { ticker: "HTB", sector: "Financials" }, // HomeTrust Bancshares, Inc.
  { ticker: "HTH", sector: "Financials" }, // Hilltop Holdings, Inc.
  { ticker: "HWBK", sector: "Financials" }, // Hawthorn Bancshares, Inc.
  { ticker: "HWC", sector: "Financials" }, // Hancock Whitney Corp.
  { ticker: "IBCP", sector: "Financials" }, // Independent Bank Corp.
  { ticker: "IBOC", sector: "Financials" }, // International Bancshares Corp.
  { ticker: "IMXI", sector: "Financials" }, // International Money Express, Inc.
  { ticker: "INBK", sector: "Financials" }, // First Internet Bancorp
  { ticker: "INDB", sector: "Financials" }, // Independent Bank Corp.
  { ticker: "INV", sector: "Financials" }, // Innventure, Inc.
  { ticker: "ISBA", sector: "Financials" }, // Isabella Bank Corp.
  { ticker: "ISTR", sector: "Financials" }, // Investar Holding Corp.
  { ticker: "ITIC", sector: "Financials" }, // Investors Title Co.
  { ticker: "IVR", sector: "Financials" }, // Invesco Mortgage Capital, Inc.
  { ticker: "JCAP", sector: "Financials" }, // Jefferson Capital, Inc.
  { ticker: "JMSB", sector: "Financials" }, // John Marshall Bancorp, Inc.
  { ticker: "JRVR", sector: "Financials" }, // James River Group Holdings, Inc.
  { ticker: "JXN", sector: "Financials" }, // Jackson Financial, Inc.
  { ticker: "KINS", sector: "Financials" }, // Kingstone Cos., Inc.
  { ticker: "KMPR", sector: "Financials" }, // Kemper Corp.
  { ticker: "KREF", sector: "Financials" }, // KKR Real Estate Finance Trust, Inc.
  { ticker: "KRNY", sector: "Financials" }, // Kearny Financial Corp.
  { ticker: "KWY", sector: "Financials" }, // Kingsway Corp.
  { ticker: "LADR", sector: "Financials" }, // Ladder Capital Corp.
  { ticker: "LARK", sector: "Financials" }, // Landmark Bancorp, Inc.
  { ticker: "LCLN", sector: "Financials" }, // Lincoln International, Inc.
  { ticker: "LCNB", sector: "Financials" }, // LCNB Corp.
  { ticker: "LDI", sector: "Financials" }, // loanDepot, Inc.
  { ticker: "LKFN", sector: "Financials" }, // Lakeland Financial Corp.
  { ticker: "LMND", sector: "Financials" }, // Lemonade, Inc.
  { ticker: "LOB", sector: "Financials" }, // Live Oak Bancshares, Inc.
  { ticker: "MBI", sector: "Financials" }, // MBIA, Inc.
  { ticker: "MBIN", sector: "Financials" }, // Merchants Bancorp
  { ticker: "MBWM", sector: "Financials" }, // Mercantile Bank Corp.
  { ticker: "MC", sector: "Financials" }, // Moelis & Co.
  { ticker: "MCB", sector: "Financials" }, // Metropolitan Bank Holding Corp.
  { ticker: "MCBS", sector: "Financials" }, // Metrocity Bankshares, Inc.
  { ticker: "MCHB", sector: "Financials" }, // Mechanics Bancorp
  { ticker: "MCY", sector: "Financials" }, // Mercury General Corp.
  { ticker: "MFA", sector: "Financials" }, // MFA Financial, Inc.
  { ticker: "MFIN", sector: "Financials" }, // Medallion Financial Corp.
  { ticker: "MIAX", sector: "Financials" }, // Miami International Holdings, Inc.
  { ticker: "MITT", sector: "Financials" }, // TPG Mortgage Investment Trust, Inc.
  { ticker: "MKTW", sector: "Financials" }, // MarketWise, Inc.
  { ticker: "MNSB", sector: "Financials" }, // MainStreet Bancshares, Inc.
  { ticker: "MPB", sector: "Financials" }, // Mid Penn Bancorp, Inc.
  { ticker: "MQ", sector: "Financials" }, // Marqeta, Inc.
  { ticker: "MRBK", sector: "Financials" }, // Meridian Corp.
  { ticker: "MRX", sector: "Financials" }, // Marex Group Ltd.
  { ticker: "MSBI", sector: "Financials" }, // Midland States Bancorp, Inc.
  { ticker: "MVBF", sector: "Financials" }, // MVB Financial Corp.
  { ticker: "MYFW", sector: "Financials" }, // First Western Financial, Inc.
  { ticker: "NATL", sector: "Financials" }, // NCR Atleos Corp.
  { ticker: "NAVI", sector: "Financials" }, // Navient Corp.
  { ticker: "NBBK", sector: "Financials" }, // NB Bancorp, Inc.
  { ticker: "NBHC", sector: "Financials" }, // National Bank Holdings Corp.
  { ticker: "NBN", sector: "Financials" }, // Northeast Bank
  { ticker: "NBTB", sector: "Financials" }, // NBT Bancorp, Inc.
  { ticker: "NECB", sector: "Financials" }, // Northeast Community Bancorp, Inc.
  { ticker: "NEWT", sector: "Financials" }, // NewtekOne, Inc.
  { ticker: "NIC", sector: "Financials" }, // Nicolet Bankshares, Inc.
  { ticker: "NKSH", sector: "Financials" }, // National Bankshares, Inc.
  { ticker: "NMIH", sector: "Financials" }, // NMI Holdings, Inc.
  { ticker: "NNI", sector: "Financials" }, // Nelnet, Inc.
  { ticker: "NODK", sector: "Financials" }, // NI Holdings, Inc.
  { ticker: "NP", sector: "Financials" }, // Neptune Insurance Holdings, Inc.
  { ticker: "NPB", sector: "Financials" }, // Northpointe Bancshares, Inc.
  { ticker: "NRDS", sector: "Financials" }, // NerdWallet, Inc.
  { ticker: "NREF", sector: "Financials" }, // Nexpoint Real Estate Finance, Inc.
  { ticker: "NRIM", sector: "Financials" }, // Northrim Bancorp, Inc.
  { ticker: "NTB", sector: "Financials" }, // Bank of NT Butterfield & Son Ltd. (The)
  { ticker: "NWBI", sector: "Financials" }, // Northwest Bancshares, Inc.
  { ticker: "NWFL", sector: "Financials" }, // Norwood Financial Corp.
  { ticker: "OBK", sector: "Financials" }, // Origin Bancorp, Inc.
  { ticker: "OBT", sector: "Financials" }, // Orange County Bancorp, Inc.
  { ticker: "OCFC", sector: "Financials" }, // OceanFirst Financial Corp.
  { ticker: "OFG", sector: "Financials" }, // OFG Bancorp
  { ticker: "ONB", sector: "Financials" }, // Old National Bancorp
  { ticker: "ONIT", sector: "Financials" }, // Onity Group, Inc.
  { ticker: "OPBK", sector: "Financials" }, // OP Bancorp
  { ticker: "OPFI", sector: "Financials" }, // OppFi, Inc.
  { ticker: "OPRT", sector: "Financials" }, // Oportun Financial Corp.
  { ticker: "ORC", sector: "Financials" }, // Orchid Island Capital, Inc.
  { ticker: "ORRF", sector: "Financials" }, // Orrstown Financial Services, Inc.
  { ticker: "OSBC", sector: "Financials" }, // Old Second Bancorp, Inc.
  { ticker: "OSCR", sector: "Financials" }, // Oscar Health, Inc.
  { ticker: "OSG", sector: "Financials" }, // Octave Specialty Group, Inc.
  { ticker: "OVBC", sector: "Financials" }, // Ohio Valley Banc Corp.
  { ticker: "OVLY", sector: "Financials" }, // Oak Valley Bancorp
  { ticker: "PAGS", sector: "Financials" }, // Pagseguro Digital Ltd.
  { ticker: "PAX", sector: "Financials" }, // Patria Investments Ltd.
  { ticker: "PAYO", sector: "Financials" }, // Payoneer Global, Inc.
  { ticker: "PAYS", sector: "Financials" }, // Paysign, Inc.
  { ticker: "PBFS", sector: "Financials" }, // Pioneer Bancorp, Inc.
  { ticker: "PCB", sector: "Financials" }, // PCB Bancorp
  { ticker: "PDLB", sector: "Financials" }, // Ponce Financial Group, Inc.
  { ticker: "PEBK", sector: "Financials" }, // Peoples Bancorp of North Carolina, Inc.
  { ticker: "PEBO", sector: "Financials" }, // Peoples Bancorp, Inc.
  { ticker: "PFBC", sector: "Financials" }, // Preferred Bank
  { ticker: "PFIS", sector: "Financials" }, // Peoples Financial Services Corp.
  { ticker: "PFS", sector: "Financials" }, // Provident Financial Services, Inc.
  { ticker: "PFSI", sector: "Financials" }, // PennyMac Financial Services, Inc.
  { ticker: "PGC", sector: "Financials" }, // Peapack-Gladstone Financial Corp.
  { ticker: "PIPR", sector: "Financials" }, // Piper Sandler Cos.
  { ticker: "PJT", sector: "Financials" }, // PJT Partners, Inc.
  { ticker: "PKBK", sector: "Financials" }, // Parke Bancorp, Inc.
  { ticker: "PLBC", sector: "Financials" }, // Plumas Bancorp
  { ticker: "PLGO", sector: "Financials" }, // Pelagos Insurance Capital Ltd.
  { ticker: "PLMR", sector: "Financials" }, // Palomar Holdings, Inc.
  { ticker: "PMT", sector: "Financials" }, // PennyMac Mortgage Investment Trust
  { ticker: "PRAA", sector: "Financials" }, // PRA Group, Inc.
  { ticker: "PRG", sector: "Financials" }, // PROG Holdings, Inc.
  { ticker: "PRK", sector: "Financials" }, // Park National Corp.
  { ticker: "PRTH", sector: "Financials" }, // Priority Technology Holdings, Inc.
  { ticker: "PSFE", sector: "Financials" }, // Paysafe Ltd.
  { ticker: "PURR", sector: "Financials" }, // Hyperliquid Strategies, Inc.
  { ticker: "PWP", sector: "Financials" }, // Perella Weinberg Partners
  { ticker: "QCRH", sector: "Financials" }, // QCR Holdings, Inc.
  { ticker: "RBB", sector: "Financials" }, // RBB Bancorp
  { ticker: "RBCAA", sector: "Financials" }, // Republic Bancorp, Inc.
  { ticker: "RBKB", sector: "Financials" }, // Rhinebeck Bancorp, Inc.
  { ticker: "RC", sector: "Financials" }, // Ready Capital Corp.
  { ticker: "RDN", sector: "Financials" }, // Radian Group, Inc.
  { ticker: "REFI", sector: "Financials" }, // Chicago Atlantic Real Estate Finance, Inc.
  { ticker: "RELY", sector: "Financials" }, // Remitly Global, Inc.
  { ticker: "RILY", sector: "Financials" }, // BRC Group Holdings, Inc.
  { ticker: "RM", sector: "Financials" }, // Regional Management Corp.
  { ticker: "RMBI", sector: "Financials" }, // Richmond Mutual Bancorp, Inc.
  { ticker: "RNST", sector: "Financials" }, // Renasant Corp.
  { ticker: "ROOT", sector: "Financials" }, // Root, Inc.
  { ticker: "RPAY", sector: "Financials" }, // Repay Holdings Corp.
  { ticker: "RPC", sector: "Financials" }, // Ridgepost Capital, Inc.
  { ticker: "RRBI", sector: "Financials" }, // Red River Bancshares, Inc.
  { ticker: "RWT", sector: "Financials" }, // Redwood Trust, Inc.
  { ticker: "SAFT", sector: "Financials" }, // Safety Insurance Group, Inc.
  { ticker: "SAMG", sector: "Financials" }, // Silvercrest Asset Management Group, Inc.
  { ticker: "SBCF", sector: "Financials" }, // Seacoast Banking Corp. of Florida
  { ticker: "SBET", sector: "Financials" }, // Sharplink, Inc.
  { ticker: "SBSI", sector: "Financials" }, // Southside Bancshares, Inc.
  { ticker: "SEVN", sector: "Financials" }, // Seven Hills Realty Trust
  { ticker: "SEZL", sector: "Financials" }, // Sezzle, Inc.
  { ticker: "SFBS", sector: "Financials" }, // ServisFirst Bancshares, Inc.
  { ticker: "SFNC", sector: "Financials" }, // Simmons First National Corp.
  { ticker: "SFST", sector: "Financials" }, // Southern First Bancshares, Inc.
  { ticker: "SHBI", sector: "Financials" }, // Shore Bancshares, Inc.
  { ticker: "SIGI", sector: "Financials" }, // Selective Insurance Group, Inc.
  { ticker: "SKWD", sector: "Financials" }, // Skyward Specialty Insurance Group, Inc.
  { ticker: "SLDE", sector: "Financials" }, // Slide Insurance Holdings, Inc.
  { ticker: "SLNH", sector: "Financials" }, // Soluna Holdings, Inc.
  { ticker: "SMBC", sector: "Financials" }, // Southern Missouri Bancorp, Inc.
  { ticker: "SMBK", sector: "Financials" }, // SmartFinancial, Inc.
  { ticker: "SNEX", sector: "Financials" }, // StoneX Group, Inc.
  { ticker: "SNFCA", sector: "Financials" }, // Security National Financial Corp.
  { ticker: "SPFI", sector: "Financials" }, // South Plains Financial, Inc.
  { ticker: "SPNT", sector: "Financials" }, // SiriusPoint Ltd.
  { ticker: "SRBK", sector: "Financials" }, // SR Bancorp, Inc.
  { ticker: "SRCE", sector: "Financials" }, // 1st Source Corp.
  { ticker: "STBA", sector: "Financials" }, // S&T Bancorp, Inc.
  { ticker: "STC", sector: "Financials" }, // Stewart Information Services Corp.
  { ticker: "STEP", sector: "Financials" }, // StepStone Group, Inc.
  { ticker: "STNE", sector: "Financials" }, // StoneCo Ltd.
  { ticker: "SVIA", sector: "Financials" }, // Silvia, Inc.
  { ticker: "SYBT", sector: "Financials" }, // Stock Yards Bancorp, Inc.
  { ticker: "TBBK", sector: "Financials" }, // Bancorp, Inc. (The)
  { ticker: "TCBK", sector: "Financials" }, // TriCo Bancshares
  { ticker: "TCBX", sector: "Financials" }, // Third Coast Bancshares, Inc.
  { ticker: "TFIN", sector: "Financials" }, // Triumph Financial, Inc.
  { ticker: "THFF", sector: "Financials" }, // First Financial Corp.
  { ticker: "TIPT", sector: "Financials" }, // Tiptree, Inc.
  { ticker: "TMP", sector: "Financials" }, // Tompkins Financial Corp.
  { ticker: "TOWN", sector: "Financials" }, // Towne Bank
  { ticker: "TREE", sector: "Financials" }, // LendingTree, Inc.
  { ticker: "TRMK", sector: "Financials" }, // Trustmark Corp.
  { ticker: "TRST", sector: "Financials" }, // TrustCo Bank Corp.
  { ticker: "TRTX", sector: "Financials" }, // TPG RE Finance Trust, Inc.
  { ticker: "TRUP", sector: "Financials" }, // Trupanion, Inc.
  { ticker: "TSBK", sector: "Financials" }, // Timberland Bancorp, Inc.
  { ticker: "TXCP", sector: "Financials" }, // Texas Capital Bancshares, Inc.
  { ticker: "UBSI", sector: "Financials" }, // United Bankshares, Inc.
  { ticker: "UCB", sector: "Financials" }, // United Community Banks, Inc.
  { ticker: "UFCS", sector: "Financials" }, // United Fire Group, Inc.
  { ticker: "UMBF", sector: "Financials" }, // UMB Financial Corp.
  { ticker: "UNTY", sector: "Financials" }, // Unity Bancorp, Inc.
  { ticker: "UPST", sector: "Financials" }, // Upstart Holdings, Inc.
  { ticker: "USCB", sector: "Financials" }, // USCB Financial Holdings, Inc.
  { ticker: "UVE", sector: "Financials" }, // Universal Insurance Holdings, Inc.
  { ticker: "UVSP", sector: "Financials" }, // Univest Financial Corp.
  { ticker: "VABK", sector: "Financials" }, // Virginia National Bankshares Corp.
  { ticker: "VALU", sector: "Financials" }, // Value Line, Inc.
  { ticker: "VCTR", sector: "Financials" }, // Victory Capital Holdings, Inc.
  { ticker: "VEL", sector: "Financials" }, // Velocity Financial, Inc.
  { ticker: "VLY", sector: "Financials" }, // Valley National Bancorp
  { ticker: "VRTS", sector: "Financials" }, // Virtus Investment Partners, Inc.
  { ticker: "WABC", sector: "Financials" }, // Westamerica Bancorp
  { ticker: "WAFD", sector: "Financials" }, // WaFd, Inc.
  { ticker: "WASH", sector: "Financials" }, // Washington Trust Bancorp, Inc.
  { ticker: "WD", sector: "Financials" }, // Walker & Dunlop, Inc.
  { ticker: "WHG", sector: "Financials" }, // Westwood Holdings Group, Inc.
  { ticker: "WLTH", sector: "Financials" }, // Wealthfront Corp.
  { ticker: "WNEB", sector: "Financials" }, // Western New England Bancorp, Inc.
  { ticker: "WRLD", sector: "Financials" }, // World Acceptance Corp.
  { ticker: "WSBC", sector: "Financials" }, // WesBanco, Inc.
  { ticker: "WSBF", sector: "Financials" }, // Waterstone Financial, Inc.
  { ticker: "WSFS", sector: "Financials" }, // WSFS Financial Corp.
  { ticker: "WT", sector: "Financials" }, // WisdomTree, Inc.
  { ticker: "WTBA", sector: "Financials" }, // West Bancorp, Inc.
  { ticker: "XZO", sector: "Financials" }, // Exzeo Group, Inc.
  // ── Health Care ──
  { ticker: "ABEO", sector: "Health Care" }, // Abeona Therapeutics, Inc.
  { ticker: "ABOS", sector: "Health Care" }, // Acumen Pharmaceuticals, Inc.
  { ticker: "ABSI", sector: "Health Care" }, // Absci Corp.
  { ticker: "ABUS", sector: "Health Care" }, // Arbutus Biopharma Corp.
  { ticker: "ACAD", sector: "Health Care" }, // ACADIA Pharmaceuticals, Inc.
  { ticker: "ACHC", sector: "Health Care" }, // Acadia Healthcare Co., Inc.
  { ticker: "ACRS", sector: "Health Care" }, // Aclaris Therapeutics, Inc.
  { ticker: "ACU", sector: "Health Care" }, // Acme United Corp.
  { ticker: "ADCT", sector: "Health Care" }, // ADC Therapeutics SA
  { ticker: "ADMA", sector: "Health Care" }, // ADMA Biologics, Inc.
  { ticker: "ADPT", sector: "Health Care" }, // Adaptive Biotechnologies Corp.
  { ticker: "ADUS", sector: "Health Care" }, // Addus HomeCare Corp.
  { ticker: "AGEN", sector: "Health Care" }, // Agenus, Inc.
  { ticker: "AGIO", sector: "Health Care" }, // Agios Pharmaceuticals, Inc.
  { ticker: "AGL", sector: "Health Care" }, // agilon health, Inc.
  { ticker: "AHCO", sector: "Health Care" }, // AdaptHealth Corp.
  { ticker: "AIRS", sector: "Health Care" }, // AirSculpt Technologies, Inc.
  { ticker: "AKBA", sector: "Health Care" }, // Akebia Therapeutics, Inc.
  { ticker: "AKTS", sector: "Health Care" }, // Aktis Oncology, Inc.
  { ticker: "ALEC", sector: "Health Care" }, // Alector, Inc.
  { ticker: "ALHC", sector: "Health Care" }, // Alignment Healthcare, Inc.
  { ticker: "ALKS", sector: "Health Care" }, // Alkermes plc
  { ticker: "ALLO", sector: "Health Care" }, // Allogene Therapeutics, Inc.
  { ticker: "ALMR", sector: "Health Care" }, // Alamar Biosciences, Inc.
  { ticker: "ALMS", sector: "Health Care" }, // Alumis, Inc.
  { ticker: "ALT", sector: "Health Care" }, // Altimmune, Inc.
  { ticker: "ALXO", sector: "Health Care" }, // ALX Oncology Holdings, Inc.
  { ticker: "AMLX", sector: "Health Care" }, // Amylyx Pharmaceuticals, Inc.
  { ticker: "AMN", sector: "Health Care" }, // AMN Healthcare Services, Inc.
  { ticker: "AMPH", sector: "Health Care" }, // Amphastar Pharmaceuticals, Inc.
  { ticker: "AMRX", sector: "Health Care" }, // Amneal Pharmaceuticals, Inc.
  { ticker: "ANAB", sector: "Health Care" }, // AnaptysBio, Inc.
  { ticker: "ANGO", sector: "Health Care" }, // AngioDynamics, Inc.
  { ticker: "ANIK", sector: "Health Care" }, // Anika Therapeutics, Inc.
  { ticker: "ANIP", sector: "Health Care" }, // ANI Pharmaceuticals, Inc.
  { ticker: "ANNX", sector: "Health Care" }, // Annexon, Inc.
  { ticker: "ANRO", sector: "Health Care" }, // Alto Neuroscience, Inc.
  { ticker: "ANTX", sector: "Health Care" }, // AN2 Therapeutics, Inc.
  { ticker: "AORT", sector: "Health Care" }, // Artivion, Inc.
  { ticker: "APMD", sector: "Health Care" }, // Apnimed, Inc.
  { ticker: "AQST", sector: "Health Care" }, // Aquestive Therapeutics, Inc.
  { ticker: "ARCT", sector: "Health Care" }, // Arcturus Therapeutics Holdings, Inc.
  { ticker: "ARDT", sector: "Health Care" }, // Ardent Health, Inc.
  { ticker: "ARDX", sector: "Health Care" }, // Ardelyx, Inc.
  { ticker: "ARMP", sector: "Health Care" }, // Armata Pharmaceuticals, Inc.
  { ticker: "ARQT", sector: "Health Care" }, // Arcutis Biotherapeutics, Inc.
  { ticker: "ARTV", sector: "Health Care" }, // Artiva Biotherapeutics, Inc.
  { ticker: "ARVN", sector: "Health Care" }, // Arvinas, Inc.
  { ticker: "ASMB", sector: "Health Care" }, // Assembly Biosciences, Inc.
  { ticker: "ASST", sector: "Health Care" }, // Strive, Inc.
  { ticker: "ASTH", sector: "Health Care" }, // Astrana Health, Inc.
  { ticker: "ATEC", sector: "Health Care" }, // Alphatec Holdings, Inc.
  { ticker: "ATRC", sector: "Health Care" }, // AtriCure, Inc.
  { ticker: "AUPH", sector: "Health Care" }, // Aurinia Pharmaceuticals, Inc.
  { ticker: "AURA", sector: "Health Care" }, // Aura Biosciences, Inc.
  { ticker: "AVAH", sector: "Health Care" }, // Aveanna Healthcare Holdings, Inc.
  { ticker: "AVBP", sector: "Health Care" }, // ArriVent Biopharma, Inc.
  { ticker: "AVIR", sector: "Health Care" }, // Atea Pharmaceuticals, Inc.
  { ticker: "AVLN", sector: "Health Care" }, // Avalyn Pharma, Inc.
  { ticker: "AVR", sector: "Health Care" }, // Anteris Technologies Global Corp.
  { ticker: "AVTX", sector: "Health Care" }, // Avalo Therapeutics, Inc.
  { ticker: "AVXL", sector: "Health Care" }, // Anavex Life Sciences Corp.
  { ticker: "AXGN", sector: "Health Care" }, // AxoGen, Inc.
  { ticker: "AZTA", sector: "Health Care" }, // Azenta, Inc.
  { ticker: "BBNX", sector: "Health Care" }, // Beta Bionics, Inc.
  { ticker: "BCAX", sector: "Health Care" }, // Bicara Therapeutics, Inc.
  { ticker: "BCRX", sector: "Health Care" }, // BioCryst Pharmaceuticals, Inc.
  { ticker: "BDTX", sector: "Health Care" }, // Black Diamond Therapeutics, Inc.
  { ticker: "BEAM", sector: "Health Care" }, // Beam Therapeutics, Inc.
  { ticker: "BFLY", sector: "Health Care" }, // Butterfly Network, Inc.
  { ticker: "BHVN", sector: "Health Care" }, // Biohaven Ltd.
  { ticker: "BIOA", sector: "Health Care" }, // BioAge Labs, Inc.
  { ticker: "BKD", sector: "Health Care" }, // Brookdale Senior Living, Inc.
  { ticker: "BNTC", sector: "Health Care" }, // Benitec Biopharma, Inc.
  { ticker: "BTSG", sector: "Health Care" }, // BrightSpring Health Services, Inc.
  { ticker: "BVS", sector: "Health Care" }, // Bioventus, Inc.
  { ticker: "CABA", sector: "Health Care" }, // Cabaletta Bio, Inc.
  { ticker: "CADL", sector: "Health Care" }, // Candel Therapeutics, Inc.
  { ticker: "CAMP", sector: "Health Care" }, // CAMP4 Therapeutics Corp.
  { ticker: "CAPR", sector: "Health Care" }, // Capricor Therapeutics, Inc.
  { ticker: "CARL", sector: "Health Care" }, // Carlsmed, Inc.
  { ticker: "CATX", sector: "Health Care" }, // Perspective Therapeutics, Inc.
  { ticker: "CBIO", sector: "Health Care" }, // Crescent Biopharma, Inc.
  { ticker: "CBLL", sector: "Health Care" }, // Ceribell, Inc.
  { ticker: "CCCC", sector: "Health Care" }, // C4 Therapeutics, Inc.
  { ticker: "CDNA", sector: "Health Care" }, // CareDx, Inc.
  { ticker: "CDXS", sector: "Health Care" }, // Codexis, Inc.
  { ticker: "CELC", sector: "Health Care" }, // Celcuity, Inc.
  { ticker: "CERS", sector: "Health Care" }, // Cerus Corp.
  { ticker: "CERT", sector: "Health Care" }, // Certara, Inc.
  { ticker: "CGEM", sector: "Health Care" }, // Cullinan Therapeutics, Inc.
  { ticker: "CGON", sector: "Health Care" }, // CG oncology, Inc.
  { ticker: "CHRS", sector: "Health Care" }, // Coherus Oncology, Inc.
  { ticker: "CLDX", sector: "Health Care" }, // Celldex Therapeutics, Inc.
  { ticker: "CLOV", sector: "Health Care" }, // Clover Health Investments Corp.
  { ticker: "CLPT", sector: "Health Care" }, // ClearPoint Neuro, Inc.
  { ticker: "CLYM", sector: "Health Care" }, // Climb Bio, Inc.
  { ticker: "CMPX", sector: "Health Care" }, // Compass Therapeutics, Inc.
  { ticker: "CNMD", sector: "Health Care" }, // CONMED Corp.
  { ticker: "CNTB", sector: "Health Care" }, // Connect Biopharma Holdings Ltd.
  { ticker: "CNTN", sector: "Health Care" }, // Canton Strategic Holdings, Inc.
  { ticker: "CNTX", sector: "Health Care" }, // Context Therapeutics, Inc.
  { ticker: "COAG", sector: "Health Care" }, // Hemab Therapeutics Holdings, Inc.
  { ticker: "COGT", sector: "Health Care" }, // Cogent Biosciences, Inc.
  { ticker: "COLL", sector: "Health Care" }, // Collegium Pharmaceutical, Inc.
  { ticker: "CON", sector: "Health Care" }, // Concentra Group Holdings Parent, Inc.
  { ticker: "CRBP", sector: "Health Care" }, // Corbus Pharmaceuticals Holdings, Inc.
  { ticker: "CRBU", sector: "Health Care" }, // Caribou Biosciences, Inc.
  { ticker: "CRMD", sector: "Health Care" }, // CorMedix, Inc.
  { ticker: "CRSP", sector: "Health Care" }, // CRISPR Therapeutics AG
  { ticker: "CRVL", sector: "Health Care" }, // CorVel Corp.
  { ticker: "CRVS", sector: "Health Care" }, // Corvus Pharmaceuticals, Inc.
  { ticker: "CSTL", sector: "Health Care" }, // Castle Biosciences, Inc.
  { ticker: "CTEV", sector: "Health Care" }, // Claritev Corp.
  { ticker: "CTKB", sector: "Health Care" }, // Cytek Biosciences, Inc.
  { ticker: "CTMX", sector: "Health Care" }, // CytomX Therapeutics, Inc.
  { ticker: "CTNM", sector: "Health Care" }, // Contineum Therapeutics, Inc.
  { ticker: "CV", sector: "Health Care" }, // CapsoVision, Inc.
  { ticker: "CVRX", sector: "Health Care" }, // CVRx, Inc.
  { ticker: "CYH", sector: "Health Care" }, // Community Health Systems, Inc.
  { ticker: "CYRX", sector: "Health Care" }, // CryoPort, Inc.
  { ticker: "CYTK", sector: "Health Care" }, // Cytokinetics, Inc.
  { ticker: "DCTH", sector: "Health Care" }, // Delcath Systems, Inc.
  { ticker: "DFTX", sector: "Health Care" }, // Definium Therapeutics, Inc.
  { ticker: "DMAC", sector: "Health Care" }, // DiaMedica Therapeutics, Inc.
  { ticker: "DMRA", sector: "Health Care" }, // Damora Therapeutics, Inc.
  { ticker: "DNA", sector: "Health Care" }, // Ginkgo Bioworks Holdings, Inc.
  { ticker: "DNLI", sector: "Health Care" }, // Denali Therapeutics, Inc.
  { ticker: "DNTH", sector: "Health Care" }, // Dianthus Therapeutics, Inc.
  { ticker: "DRUG", sector: "Health Care" }, // Bright Minds Biosciences, Inc.
  { ticker: "DSGN", sector: "Health Care" }, // Design Therapeutics, Inc.
  { ticker: "DTIL", sector: "Health Care" }, // Precision BioSciences, Inc.
  { ticker: "DYN", sector: "Health Care" }, // Dyne Therapeutics, Inc.
  { ticker: "EBS", sector: "Health Care" }, // Emergent BioSolutions, Inc.
  { ticker: "EDIT", sector: "Health Care" }, // Editas Medicine, Inc.
  { ticker: "EIKN", sector: "Health Care" }, // Eikon Therapeutics, Inc.
  { ticker: "ELDN", sector: "Health Care" }, // Eledon Pharmaceuticals, Inc.
  { ticker: "ELMD", sector: "Health Care" }, // Electromed, Inc.
  { ticker: "ELTX", sector: "Health Care" }, // Elicio Therapeutics, Inc.
  { ticker: "ELVN", sector: "Health Care" }, // Enliven Therapeutics, Inc.
  { ticker: "EMBC", sector: "Health Care" }, // Embecta Corp.
  { ticker: "ENOV", sector: "Health Care" }, // Enovis Corp.
  { ticker: "ENTA", sector: "Health Care" }, // Enanta Pharmaceuticals, Inc.
  { ticker: "EOLS", sector: "Health Care" }, // Evolus, Inc.
  { ticker: "ERAS", sector: "Health Care" }, // Erasca, Inc.
  { ticker: "ESTA", sector: "Health Care" }, // Establishment Labs Holdings, Inc.
  { ticker: "ETON", sector: "Health Care" }, // Eton Pharmaceuticals, Inc.
  { ticker: "EVH", sector: "Health Care" }, // Evolent Health, Inc.
  { ticker: "EVMN", sector: "Health Care" }, // Evommune, Inc.
  { ticker: "EWTX", sector: "Health Care" }, // Edgewise Therapeutics, Inc.
  { ticker: "EYPT", sector: "Health Care" }, // EyePoint, Inc.
  { ticker: "FDMT", sector: "Health Care" }, // 4D Molecular Therapeutics, Inc.
  { ticker: "FENC", sector: "Health Care" }, // Fennec Pharmaceuticals, Inc.
  { ticker: "FHTX", sector: "Health Care" }, // Foghorn Therapeutics, Inc.
  { ticker: "FLGT", sector: "Health Care" }, // Fulgent Genetics, Inc.
  { ticker: "FTRE", sector: "Health Care" }, // Fortrea Holdings, Inc.
  { ticker: "FULC", sector: "Health Care" }, // Fulcrum Therapeutics, Inc.
  { ticker: "GALT", sector: "Health Care" }, // Galectin Therapeutics, Inc.
  { ticker: "GENB", sector: "Health Care" }, // Generate Biomedicines, Inc.
  { ticker: "GERN", sector: "Health Care" }, // Geron Corp.
  { ticker: "GKOS", sector: "Health Care" }, // Glaukos Corp.
  { ticker: "GLSI", sector: "Health Care" }, // Greenwich Lifesciences, Inc.
  { ticker: "GLUE", sector: "Health Care" }, // Monte Rosa Therapeutics, Inc.
  { ticker: "GMRS", sector: "Health Care" }, // GMR Solutions, Inc.
  { ticker: "GRAL", sector: "Health Care" }, // GRAIL, Inc.
  { ticker: "GRDN", sector: "Health Care" }, // Guardian Pharmacy Services, Inc.
  { ticker: "GYRE", sector: "Health Care" }, // Gyre Therapeutics, Inc.
  { ticker: "HAE", sector: "Health Care" }, // Haemonetics Corp.
  { ticker: "HIMS", sector: "Health Care" }, // Hims & Hers Health, Inc.
  { ticker: "HNGE", sector: "Health Care" }, // Hinge Health, Inc.
  { ticker: "HQY", sector: "Health Care" }, // HealthEquity, Inc.
  { ticker: "HRMY", sector: "Health Care" }, // Harmony Biosciences Holdings, Inc.
  { ticker: "HROW", sector: "Health Care" }, // Harrow, Inc.
  { ticker: "HRTX", sector: "Health Care" }, // Heron Therapeutics, Inc.
  { ticker: "HSTM", sector: "Health Care" }, // HealthStream, Inc.
  { ticker: "HTFL", sector: "Health Care" }, // HeartFlow, Inc.
  { ticker: "HYPR", sector: "Health Care" }, // Hyperfine, Inc.
  { ticker: "IART", sector: "Health Care" }, // Integra LifeSciences Holdings Corp.
  { ticker: "IBRX", sector: "Health Care" }, // ImmunityBio, Inc.
  { ticker: "ICUI", sector: "Health Care" }, // ICU Medical, Inc.
  { ticker: "IDYA", sector: "Health Care" }, // Ideaya Biosciences, Inc.
  { ticker: "IKT", sector: "Health Care" }, // Inhibikase Therapeutics, Inc.
  { ticker: "IMMX", sector: "Health Care" }, // Immix Biopharma, Inc.
  { ticker: "IMNM", sector: "Health Care" }, // Immunome, Inc.
  { ticker: "IMRX", sector: "Health Care" }, // Immuneering Corp.
  { ticker: "IMVT", sector: "Health Care" }, // Immunovant, Inc.
  { ticker: "INBX", sector: "Health Care" }, // Inhibrx Biosciences, Inc.
  { ticker: "INFU", sector: "Health Care" }, // InfuSystem Holdings, Inc.
  { ticker: "INGN", sector: "Health Care" }, // Inogen, Inc.
  { ticker: "INNV", sector: "Health Care" }, // Innovage Holding Corp.
  { ticker: "INSP", sector: "Health Care" }, // Inspire Medical Systems, Inc.
  { ticker: "INVA", sector: "Health Care" }, // Innoviva, Inc.
  { ticker: "IOVA", sector: "Health Care" }, // Iovance Biotherapeutics, Inc.
  { ticker: "IPSC", sector: "Health Care" }, // Century Therapeutics, Inc.
  { ticker: "IRD", sector: "Health Care" }, // Opus Genetics, Inc.
  { ticker: "IRMD", sector: "Health Care" }, // iRadimed Corp.
  { ticker: "IRON", sector: "Health Care" }, // Disc Medicine, Inc.
  { ticker: "IRTC", sector: "Health Care" }, // IRhythm Holdings, Inc.
  { ticker: "IRWD", sector: "Health Care" }, // Ironwood Pharmaceuticals, Inc.
  { ticker: "IVVD", sector: "Health Care" }, // Invivyd, Inc.
  { ticker: "JANX", sector: "Health Care" }, // Janux Therapeutics, Inc.
  { ticker: "JBIO", sector: "Health Care" }, // Jade Biosciences, Inc.
  { ticker: "KARD", sector: "Health Care" }, // Kardigan, Inc.
  { ticker: "KIDS", sector: "Health Care" }, // OrthoPediatrics Corp.
  { ticker: "KLRA", sector: "Health Care" }, // Kailera Therapeutics, Inc.
  { ticker: "KMTS", sector: "Health Care" }, // Kestra Medical Technologies Ltd.
  { ticker: "KNSA", sector: "Health Care" }, // Kiniksa Pharmaceuticals International plc
  { ticker: "KOD", sector: "Health Care" }, // Kodiak Sciences, Inc.
  { ticker: "KPTIQ", sector: "Health Care" }, // Karyopharm Therapeutics, Inc.
  { ticker: "KRMD", sector: "Health Care" }, // KORU Medical Systems, Inc.
  { ticker: "KROS", sector: "Health Care" }, // Keros Therapeutics, Inc.
  { ticker: "KRRO", sector: "Health Care" }, // Korro Bio, Inc.
  { ticker: "KRYS", sector: "Health Care" }, // Krystal Biotech, Inc.
  { ticker: "KURA", sector: "Health Care" }, // Kura Oncology, Inc.
  { ticker: "KYMR", sector: "Health Care" }, // Kymera Therapeutics, Inc.
  { ticker: "KYTX", sector: "Health Care" }, // Kyverna Therapeutics, Inc.
  { ticker: "LBRX", sector: "Health Care" }, // LB Pharmaceuticals, Inc.
  { ticker: "LCTX", sector: "Health Care" }, // Lineage Cell Therapeutics, Inc.
  { ticker: "LENZ", sector: "Health Care" }, // LENZ Therapeutics, Inc.
  { ticker: "LFCR", sector: "Health Care" }, // Lifecore Biomedical, Inc.
  { ticker: "LFMD", sector: "Health Care" }, // LifeMD, Inc.
  { ticker: "LFST", sector: "Health Care" }, // LifeStance Health Group, Inc.
  { ticker: "LGND", sector: "Health Care" }, // Ligand Pharmaceuticals, Inc.
  { ticker: "LIVN", sector: "Health Care" }, // LivaNova plc
  { ticker: "LMAT", sector: "Health Care" }, // LeMaitre Vascular, Inc.
  { ticker: "LMRI", sector: "Health Care" }, // Lumexa Imaging Holdings, Inc.
  { ticker: "LNTH", sector: "Health Care" }, // Lantheus Holdings, Inc.
  { ticker: "LQDA", sector: "Health Care" }, // Liquidia Corp.
  { ticker: "LRMR", sector: "Health Care" }, // Larimar Therapeutics, Inc.
  { ticker: "LUCD", sector: "Health Care" }, // Lucid Diagnostics, Inc.
  { ticker: "LXEO", sector: "Health Care" }, // Lexeo Therapeutics, Inc.
  { ticker: "LXRX", sector: "Health Care" }, // Lexicon Pharmaceuticals, Inc.
  { ticker: "LYEL", sector: "Health Care" }, // Lyell Immunopharma, Inc.
  { ticker: "MANE", sector: "Health Care" }, // VeraDermics, Inc.
  { ticker: "MAZE", sector: "Health Care" }, // Maze Therapeutics, Inc.
  { ticker: "MBX", sector: "Health Care" }, // MBX Biosciences, Inc.
  { ticker: "MD", sector: "Health Care" }, // Pediatrix Medical Group, Inc.
  { ticker: "MDWD", sector: "Health Care" }, // MediWound Ltd.
  { ticker: "MDXG", sector: "Health Care" }, // MiMedx Group, Inc.
  { ticker: "MGNX", sector: "Health Care" }, // MacroGenics, Inc.
  { ticker: "MGTX", sector: "Health Care" }, // MeiraGTx Holdings plc
  { ticker: "MIRM", sector: "Health Care" }, // Mirum Pharmaceuticals, Inc.
  { ticker: "MLAB", sector: "Health Care" }, // Mesa Laboratories, Inc.
  { ticker: "MLYS", sector: "Health Care" }, // Mineralys Therapeutics, Inc.
  { ticker: "MMED", sector: "Health Care" }, // MiniMed Group, Inc.
  { ticker: "MMSI", sector: "Health Care" }, // Merit Medical Systems, Inc.
  { ticker: "MNKD", sector: "Health Care" }, // MannKind Corp.
  { ticker: "MNPR", sector: "Health Care" }, // Monopar Therapeutics, Inc.
  { ticker: "MOBI", sector: "Health Care" }, // Mobia Medical, Inc.
  { ticker: "MPLT", sector: "Health Care" }, // MapLight Therapeutics, Inc.
  { ticker: "MRVI", sector: "Health Care" }, // Maravai LifeSciences Holdings, Inc.
  { ticker: "MYGN", sector: "Health Care" }, // Myriad Genetics, Inc.
  { ticker: "NAUT", sector: "Health Care" }, // Nautilus Biotechnology, Inc.
  { ticker: "NEO", sector: "Health Care" }, // NeoGenomics, Inc.
  { ticker: "NEOG", sector: "Health Care" }, // Neogen Corp.
  { ticker: "NERV", sector: "Health Care" }, // Minerva Neurosciences, Inc.
  { ticker: "NGNE", sector: "Health Care" }, // Neurogene, Inc.
  { ticker: "NHC", sector: "Health Care" }, // National HealthCare Corp.
  { ticker: "NKTR", sector: "Health Care" }, // Nektar Therapeutics
  { ticker: "NKTX", sector: "Health Care" }, // Nkarta, Inc.
  { ticker: "NMRA", sector: "Health Care" }, // Neumora Therapeutics, Inc.
  { ticker: "NPCE", sector: "Health Care" }, // NeuroPace, Inc.
  { ticker: "NRC", sector: "Health Care" }, // NRC Health
  { ticker: "NRIX", sector: "Health Care" }, // Nurix Therapeutics, Inc.
  { ticker: "NTLA", sector: "Health Care" }, // Intellia Therapeutics, Inc.
  { ticker: "NUTX", sector: "Health Care" }, // Nutex Health, Inc.
  { ticker: "NUVB", sector: "Health Care" }, // Nuvation Bio, Inc.
  { ticker: "NVAX", sector: "Health Care" }, // Novavax, Inc.
  { ticker: "NVCR", sector: "Health Care" }, // Novocure Ltd.
  { ticker: "NVCT", sector: "Health Care" }, // Nuvectis Pharma, Inc.
  { ticker: "OABI", sector: "Health Care" }, // OmniAb, Inc.
  { ticker: "OBIO", sector: "Health Care" }, // Orchestra BioMed Holdings, Inc.
  { ticker: "OCGN", sector: "Health Care" }, // Ocugen, Inc.
  { ticker: "OCUL", sector: "Health Care" }, // Ocular Therapeutix, Inc.
  { ticker: "ODTX", sector: "Health Care" }, // Odyssey Therapeutics, Inc.
  { ticker: "OFIX", sector: "Health Care" }, // Orthofix Medical, Inc.
  { ticker: "OKUR", sector: "Health Care" }, // OnKure Therapeutics, Inc.
  { ticker: "OLMA", sector: "Health Care" }, // Olema Pharmaceuticals, Inc.
  { ticker: "OMCL", sector: "Health Care" }, // Omnicell, Inc.
  { ticker: "OMDA", sector: "Health Care" }, // Omada Health, Inc.
  { ticker: "OMER", sector: "Health Care" }, // Omeros Corp.
  { ticker: "OPCH", sector: "Health Care" }, // Option Care Health, Inc.
  { ticker: "OPK", sector: "Health Care" }, // OPKO Health, Inc.
  { ticker: "ORGO", sector: "Health Care" }, // Organogenesis Holdings, Inc.
  { ticker: "ORIC", sector: "Health Care" }, // ORIC Pharmaceuticals, Inc.
  { ticker: "ORKA", sector: "Health Care" }, // Oruka Therapeutics, Inc.
  { ticker: "ORMP", sector: "Health Care" }, // Oramed Pharmaceuticals, Inc.
  { ticker: "OSUR", sector: "Health Care" }, // OraSure Technologies, Inc.
  { ticker: "OVID", sector: "Health Care" }, // Ovid therapeutics, Inc.
  { ticker: "PACB", sector: "Health Care" }, // Pacific Biosciences of California, Inc.
  { ticker: "PACS", sector: "Health Care" }, // PACS Group, Inc.
  { ticker: "PAHC", sector: "Health Care" }, // Phibro Animal Health Corp.
  { ticker: "PALI", sector: "Health Care" }, // Palisade Bio, Inc.
  { ticker: "PBH", sector: "Health Care" }, // Prestige Consumer Healthcare, Inc.
  { ticker: "PBLS", sector: "Health Care" }, // Parabilis Medicines, Inc.
  { ticker: "PBYI", sector: "Health Care" }, // Puma Biotechnology, Inc.
  { ticker: "PCVX", sector: "Health Care" }, // Vaxcyte, Inc.
  { ticker: "PDEX", sector: "Health Care" }, // Pro-Dex, Inc.
  { ticker: "PGEN", sector: "Health Care" }, // Precigen, Inc.
  { ticker: "PGNY", sector: "Health Care" }, // Progyny, Inc.
  { ticker: "PHAT", sector: "Health Care" }, // Phathom Pharmaceuticals, Inc.
  { ticker: "PHR", sector: "Health Care" }, // Phreesia, Inc.
  { ticker: "PLSE", sector: "Health Care" }, // Pulse Biosciences, Inc.
  { ticker: "PLX", sector: "Health Care" }, // Protalix BioTherapeutics, Inc.
  { ticker: "PNTG", sector: "Health Care" }, // Pennant Group, Inc. (The)
  { ticker: "PRAX", sector: "Health Care" }, // Praxis Precision Medicines, Inc.
  { ticker: "PRCT", sector: "Health Care" }, // PROCEPT BioRobotics Corp.
  { ticker: "PRGO", sector: "Health Care" }, // Perrigo Co. plc
  { ticker: "PRLD", sector: "Health Care" }, // Prelude Therapeutics, Inc.
  { ticker: "PRME", sector: "Health Care" }, // Prime Medicine, Inc.
  { ticker: "PROK", sector: "Health Care" }, // ProKidney Corp.
  { ticker: "PRTA", sector: "Health Care" }, // Prothena Corp. plc
  { ticker: "PRVA", sector: "Health Care" }, // Privia Health Group, Inc.
  { ticker: "PSNL", sector: "Health Care" }, // Personalis, Inc.
  { ticker: "PTCT", sector: "Health Care" }, // PTC Therapeutics, Inc.
  { ticker: "PTGX", sector: "Health Care" }, // Protagonist Therapeutics, Inc.
  { ticker: "PVLA", sector: "Health Care" }, // Palvella Therapeutics, Inc.
  { ticker: "QDEL", sector: "Health Care" }, // QuidelOrtho Corp.
  { ticker: "QTRX", sector: "Health Care" }, // Quanterix Corp.
  { ticker: "QUIT", sector: "Health Care" }, // Achieve Life Sciences, Inc.
  { ticker: "RAPP", sector: "Health Care" }, // Rapport Therapeutics, Inc.
  { ticker: "RARE", sector: "Health Care" }, // Ultragenyx Pharmaceutical, Inc.
  { ticker: "RCKT", sector: "Health Care" }, // Rocket Pharmaceuticals, Inc.
  { ticker: "RCUS", sector: "Health Care" }, // Arcus Biosciences, Inc.
  { ticker: "RDNT", sector: "Health Care" }, // RadNet, Inc.
  { ticker: "REPL", sector: "Health Care" }, // Replimune Group, Inc.
  { ticker: "RGNX", sector: "Health Care" }, // REGENXBIO, Inc.
  { ticker: "RIGL", sector: "Health Care" }, // Rigel Pharmaceuticals, Inc.
  { ticker: "RLAY", sector: "Health Care" }, // Relay Therapeutics, Inc.
  { ticker: "RLMD", sector: "Health Care" }, // Relmada Therapeutics, Inc.
  { ticker: "RNA", sector: "Health Care" }, // Atrium Therapeutics, Inc.
  { ticker: "RNAC", sector: "Health Care" }, // Cartesian Therapeutics, Inc.
  { ticker: "RXRX", sector: "Health Care" }, // Recursion Pharmaceuticals, Inc.
  { ticker: "RXST", sector: "Health Care" }, // RxSight, Inc.
  { ticker: "RYTM", sector: "Health Care" }, // Rhythm Pharmaceuticals, Inc.
  { ticker: "RZLT", sector: "Health Care" }, // Rezolute, Inc.
  { ticker: "SABS", sector: "Health Care" }, // SAB Biotherapeutics, Inc.
  { ticker: "SANA", sector: "Health Care" }, // Sana Biotechnology, Inc.
  { ticker: "SBC", sector: "Health Care" }, // SBC Medical Group Holdings, Inc.
  { ticker: "SCTX", sector: "Health Care" }, // Scribe Therapeutics, Inc.
  { ticker: "SDGR", sector: "Health Care" }, // Schrodinger, Inc.
  { ticker: "SENS", sector: "Health Care" }, // Senseonics Holdings, Inc.
  { ticker: "SEPN", sector: "Health Care" }, // Septerna, Inc.
  { ticker: "SGHT", sector: "Health Care" }, // Sight Sciences, Inc.
  { ticker: "SGMT", sector: "Health Care" }, // Sagimet Biosciences, Inc.
  { ticker: "SGP", sector: "Health Care" }, // SpyGlass Pharma, Inc.
  { ticker: "SGRY", sector: "Health Care" }, // Surgery Partners, Inc.
  { ticker: "SI", sector: "Health Care" }, // Shoulder Innovations, Inc.
  { ticker: "SIBN", sector: "Health Care" }, // SI-BONE, Inc.
  { ticker: "SIGA", sector: "Health Care" }, // SIGA Technologies, Inc.
  { ticker: "SION", sector: "Health Care" }, // Sionna Therapeutics, Inc.
  { ticker: "SLDB", sector: "Health Care" }, // Solid Biosciences, Inc.
  { ticker: "SLS", sector: "Health Care" }, // SELLAS Life Sciences Group, Inc.
  { ticker: "SMTI", sector: "Health Care" }, // Sanara Medtech, Inc.
  { ticker: "SNDA", sector: "Health Care" }, // Sonida Senior Living, Inc.
  { ticker: "SNDX", sector: "Health Care" }, // Syndax Pharmaceuticals, Inc.
  { ticker: "SPRB", sector: "Health Care" }, // Spruce Biosciences, Inc.
  { ticker: "SPRY", sector: "Health Care" }, // ARS Pharmaceuticals, Inc.
  { ticker: "SPTX", sector: "Health Care" }, // Seaport Therapeutics, Inc.
  { ticker: "SRPT", sector: "Health Care" }, // Sarepta Therapeutics, Inc.
  { ticker: "SRRK", sector: "Health Care" }, // Scholar Rock Holding Corp.
  { ticker: "SRTA", sector: "Health Care" }, // Strata Critical Medical, Inc.
  { ticker: "SRZN", sector: "Health Care" }, // Surrozen, Inc.
  { ticker: "STAA", sector: "Health Care" }, // STAAR Surgical Co.
  { ticker: "STLN", sector: "Health Care" }, // Starling Oncology, Inc.
  { ticker: "STOK", sector: "Health Care" }, // Stoke Therapeutics, Inc.
  { ticker: "STRO", sector: "Health Care" }, // Sutro Biopharma, Inc.
  { ticker: "STTK", sector: "Health Care" }, // Shattuck Labs, Inc.
  { ticker: "STXS", sector: "Health Care" }, // Stereotaxis, Inc.
  { ticker: "SUPN", sector: "Health Care" }, // Indivior Pharmaceuticals, Inc. (Yahoo: Supernus, Inc.)
  { ticker: "SVRA", sector: "Health Care" }, // Savara, Inc.
  { ticker: "SYRE", sector: "Health Care" }, // Spyre Therapeutics, Inc.
  { ticker: "TARA", sector: "Health Care" }, // Protara Therapeutics, Inc.
  { ticker: "TARS", sector: "Health Care" }, // Tarsus Pharmaceuticals, Inc.
  { ticker: "TCMD", sector: "Health Care" }, // Tactile Systems Technology, Inc.
  { ticker: "TDOC", sector: "Health Care" }, // Teladoc Health, Inc.
  { ticker: "TECX", sector: "Health Care" }, // Tectonic Therapeutic, Inc.
  { ticker: "TENX", sector: "Health Care" }, // Tenax Therapeutics, Inc.
  { ticker: "TGTX", sector: "Health Care" }, // TG Therapeutics, Inc.
  { ticker: "TKNO", sector: "Health Care" }, // Alpha Teknova, Inc.
  { ticker: "TLSI", sector: "Health Care" }, // TriSalus Life Sciences, Inc.
  { ticker: "TMDX", sector: "Health Care" }, // TransMedics Group, Inc.
  { ticker: "TNDM", sector: "Health Care" }, // Tandem Diabetes Care, Inc.
  { ticker: "TNGX", sector: "Health Care" }, // Tango Therapeutics, Inc.
  { ticker: "TNXP", sector: "Health Care" }, // Tonix Pharmaceuticals Holding Corp.
  { ticker: "TRAX", sector: "Health Care" }, // First Tracks Biotherapeutics, Inc.
  { ticker: "TRDA", sector: "Health Care" }, // Entrada Therapeutics, Inc.
  { ticker: "TRVI", sector: "Health Care" }, // Trevi Therapeutics, Inc.
  { ticker: "TSHA", sector: "Health Care" }, // Taysha Gene Therapies, Inc.
  { ticker: "TVTX", sector: "Health Care" }, // Travere Therapeutics, Inc.
  { ticker: "TWST", sector: "Health Care" }, // Twist Bioscience Corp.
  { ticker: "TXG", sector: "Health Care" }, // 10X Genomics, Inc.
  { ticker: "TYRA", sector: "Health Care" }, // Tyra Biosciences, Inc.
  { ticker: "UFPT", sector: "Health Care" }, // UFP Technologies, Inc.
  { ticker: "UNCY", sector: "Health Care" }, // Unicycive Therapeutics, Inc.
  { ticker: "UPB", sector: "Health Care" }, // Upstream Bio, Inc.
  { ticker: "URGN", sector: "Health Care" }, // UroGen Pharma Ltd.
  { ticker: "USPH", sector: "Health Care" }, // US Physical Therapy, Inc.
  { ticker: "UTMD", sector: "Health Care" }, // Utah Medical Products, Inc.
  { ticker: "VCEL", sector: "Health Care" }, // Vericel Corp.
  { ticker: "VCYT", sector: "Health Care" }, // Veracyte, Inc.
  { ticker: "VERA", sector: "Health Care" }, // Vera Therapeutics, Inc.
  { ticker: "VIR", sector: "Health Care" }, // Vir Biotechnology, Inc.
  { ticker: "VMD", sector: "Health Care" }, // Viemed Healthcare, Inc.
  { ticker: "VNDA", sector: "Health Care" }, // Vanda Pharmaceuticals, Inc.
  { ticker: "VOR", sector: "Health Care" }, // Vor BioPharma, Inc.
  { ticker: "VRDN", sector: "Health Care" }, // Viridian Therapeutics, Inc.
  { ticker: "VREX", sector: "Health Care" }, // Varex Imaging Corp.
  { ticker: "VSTM", sector: "Health Care" }, // Verastem, Inc.
  { ticker: "VYGR", sector: "Health Care" }, // Voyager Therapeutics, Inc.
  { ticker: "WAY", sector: "Health Care" }, // Waystar Holding Corp.
  { ticker: "WGS", sector: "Health Care" }, // GeneDx Holdings Corp.
  { ticker: "WHWK", sector: "Health Care" }, // Whitehawk Therapeutics, Inc.
  { ticker: "WVE", sector: "Health Care" }, // Wave Life Sciences, Inc.
  { ticker: "XENE", sector: "Health Care" }, // Xenon Pharmaceuticals, Inc.
  { ticker: "XERS", sector: "Health Care" }, // Xeris Biopharma Holdings, Inc.
  { ticker: "XFOR", sector: "Health Care" }, // X4 Pharmaceuticals, Inc.
  { ticker: "XNCR", sector: "Health Care" }, // Xencor, Inc.
  { ticker: "XRAY", sector: "Health Care" }, // DENTSPLY SIRONA, Inc.
  { ticker: "ZBIO", sector: "Health Care" }, // Zenas Biopharma, Inc.
  { ticker: "ZNTL", sector: "Health Care" }, // Zentalis Pharmaceuticals, Inc.
  { ticker: "ZURA", sector: "Health Care" }, // Zura Bio Ltd.
  { ticker: "ZVRA", sector: "Health Care" }, // Zevra Therapeutics, Inc.
  { ticker: "ZYME", sector: "Health Care" }, // Zymeworks, Inc.
  // ── Industrials ──
  { ticker: "AADX", sector: "Industrials" }, // Applied Aerospace & Defense, Inc.
  { ticker: "ABM", sector: "Industrials" }, // ABM Industries, Inc.
  { ticker: "ACCO", sector: "Industrials" }, // ACCO Brands Corp.
  { ticker: "ACHR", sector: "Industrials" }, // Archer Aviation, Inc.
  { ticker: "AEBI", sector: "Industrials" }, // Aebi Schmidt Holding AG
  { ticker: "AGX", sector: "Industrials" }, // Argan, Inc.
  { ticker: "AIN", sector: "Industrials" }, // Albany International Corp.
  { ticker: "AIR", sector: "Industrials" }, // AAR Corp.
  { ticker: "AIRJ", sector: "Industrials" }, // AirJoule Technologies Corp.
  { ticker: "AIRO", sector: "Industrials" }, // AIRO Group Holdings, Inc.
  { ticker: "ALG", sector: "Industrials" }, // Alamo Group, Inc.
  { ticker: "ALGT", sector: "Industrials" }, // Allegiant Travel Co.
  { ticker: "ALH", sector: "Industrials" }, // Alliance Laundry Holdings, Inc.
  { ticker: "ALNT", sector: "Industrials" }, // Allient, Inc.
  { ticker: "ALTG", sector: "Industrials" }, // Alta Equipment Group, Inc.
  { ticker: "AMPX", sector: "Industrials" }, // Amprius Technologies, Inc.
  { ticker: "AMRC", sector: "Industrials" }, // Ameresco, Inc.
  { ticker: "AMSC", sector: "Industrials" }, // American Superconductor Corp.
  { ticker: "AP", sector: "Industrials" }, // Ampco-Pittsburgh Corp.
  { ticker: "APOG", sector: "Industrials" }, // Apogee Enterprises, Inc.
  { ticker: "ARCB", sector: "Industrials" }, // ArcBest Corp.
  { ticker: "AREC", sector: "Industrials" }, // American Resources Corp.
  { ticker: "ARRY", sector: "Industrials" }, // Array Technologies, Inc.
  { ticker: "ASLE", sector: "Industrials" }, // AerSale Corp.
  { ticker: "ASTE", sector: "Industrials" }, // Astec Industries, Inc.
  { ticker: "ASUR", sector: "Industrials" }, // Asure Software, Inc.
  { ticker: "ATMU", sector: "Industrials" }, // Atmus Filtration Technologies, Inc.
  { ticker: "ATRO", sector: "Industrials" }, // Astronics Corp.
  { ticker: "AVEX", sector: "Industrials" }, // Aevex Corp.
  { ticker: "AZZ", sector: "Industrials" }, // AZZ, Inc.
  { ticker: "BBCP", sector: "Industrials" }, // Concrete Pumping Holdings, Inc.
  { ticker: "BBSI", sector: "Industrials" }, // Barrett Business Services, Inc.
  { ticker: "BBUC", sector: "Industrials" }, // Brookfield Business Corp.
  { ticker: "BCC", sector: "Industrials" }, // Boise Cascade Co.
  { ticker: "BCO", sector: "Industrials" }, // Brink's Co. (The)
  { ticker: "BETA", sector: "Industrials" }, // Beta Technologies, Inc.
  { ticker: "BKSY", sector: "Industrials" }, // BlackSky Technology, Inc.
  { ticker: "BLBD", sector: "Industrials" }, // Blue Bird Corp.
  { ticker: "BV", sector: "Industrials" }, // BrightView Holdings, Inc.
  { ticker: "BW", sector: "Industrials" }, // Babcock & Wilcox Enterprises, Inc.
  { ticker: "BXC", sector: "Industrials" }, // BlueLinx Holdings, Inc.
  { ticker: "CDNL", sector: "Industrials" }, // Cardinal Infrastructure Group, Inc.
  { ticker: "CDRE", sector: "Industrials" }, // Cadre Holdings, Inc.
  { ticker: "CECO", sector: "Industrials" }, // CECO Environmental Corp.
  { ticker: "CIX", sector: "Industrials" }, // CompX International, Inc.
  { ticker: "CMCO", sector: "Industrials" }, // Columbus McKinnon Corp.
  { ticker: "CMDB", sector: "Industrials" }, // Costamare Bulkers Holdings Ltd.
  { ticker: "CMPR", sector: "Industrials" }, // Cimpress plc
  { ticker: "CMRE", sector: "Industrials" }, // Costamare, Inc.
  { ticker: "CNDT", sector: "Industrials" }, // Conduent, Inc.
  { ticker: "CNXC", sector: "Industrials" }, // Concentrix Corp.
  { ticker: "CRAI", sector: "Industrials" }, // CRA International, Inc.
  { ticker: "CSW", sector: "Industrials" }, // CSW Industrials, Inc.
  { ticker: "CTOS", sector: "Industrials" }, // Custom Truck One Source, Inc.
  { ticker: "CTRI", sector: "Industrials" }, // Centuri Holdings, Inc.
  { ticker: "CVLG", sector: "Industrials" }, // Covenant Logistics Group, Inc.
  { ticker: "CWST", sector: "Industrials" }, // Casella Waste Systems, Inc.
  { ticker: "CXW", sector: "Industrials" }, // CoreCivic, Inc.
  { ticker: "DCO", sector: "Industrials" }, // Ducommun, Inc.
  { ticker: "DDD", sector: "Industrials" }, // 3D Systems Corp.
  { ticker: "DLX", sector: "Industrials" }, // Deluxe Corp.
  { ticker: "DNOW", sector: "Industrials" }, // DNOW, Inc.
  { ticker: "DSGR", sector: "Industrials" }, // Distribution Solutions Group, Inc.
  { ticker: "DXPE", sector: "Industrials" }, // DXP Enterprises, Inc.
  { ticker: "EAF", sector: "Industrials" }, // GrafTech International Ltd.
  { ticker: "EBF", sector: "Industrials" }, // Ennis, Inc.
  { ticker: "ELMT", sector: "Industrials" }, // Elmet Group Co. (The)
  { ticker: "ENS", sector: "Industrials" }, // EnerSys
  { ticker: "ENVX", sector: "Industrials" }, // Enovix Corp.
  { ticker: "EOSE", sector: "Industrials" }, // Eos Energy Enterprises, Inc.
  { ticker: "EPAC", sector: "Industrials" }, // Enerpac Tool Group Corp.
  { ticker: "ERII", sector: "Industrials" }, // Energy Recovery, Inc.
  { ticker: "EROC", sector: "Industrials" }, // ERock, Inc.
  { ticker: "ESE", sector: "Industrials" }, // ESCO Technologies, Inc.
  { ticker: "ESP", sector: "Industrials" }, // Espey Mfg. & Electronics Corp.
  { ticker: "EVEX", sector: "Industrials" }, // Eve Holding, Inc.
  { ticker: "EVI", sector: "Industrials" }, // EVI Industries, Inc.
  { ticker: "EXPO", sector: "Industrials" }, // Exponent, Inc.
  { ticker: "FA", sector: "Industrials" }, // First Advantage Corp.
  { ticker: "FBYD", sector: "Industrials" }, // Falcon's Beyond Global, Inc.
  { ticker: "FC", sector: "Industrials" }, // Franklin Covey Co.
  { ticker: "FCEL", sector: "Industrials" }, // FuelCell Energy, Inc.
  { ticker: "FELE", sector: "Industrials" }, // Franklin Electric Co., Inc.
  { ticker: "FIP", sector: "Industrials" }, // FTAI Infrastructure, Inc.
  { ticker: "FJET", sector: "Industrials" }, // Starfighters Space, Inc.
  { ticker: "FLNC", sector: "Industrials" }, // Fluence Energy, Inc.
  { ticker: "FLR", sector: "Industrials" }, // Fluor Corp.
  { ticker: "FLY", sector: "Industrials" }, // Firefly Aerospace, Inc.
  { ticker: "FLYX", sector: "Industrials" }, // flyExclusive, Inc.
  { ticker: "FSS", sector: "Industrials" }, // Federal Signal Corp.
  { ticker: "FSTR", sector: "Industrials" }, // L B Foster Co.
  { ticker: "FWRD", sector: "Industrials" }, // Forward Air Corp.
  { ticker: "GATX", sector: "Industrials" }, // GATX Corp.
  { ticker: "GBX", sector: "Industrials" }, // Greenbrier Cos., Inc. (The)
  { ticker: "GENC", sector: "Industrials" }, // Gencor Industries, Inc.
  { ticker: "GEO", sector: "Industrials" }, // GEO Group, Inc. (The)
  { ticker: "GFF", sector: "Industrials" }, // Griffon Corp.
  { ticker: "GHM", sector: "Industrials" }, // Graham Corp.
  { ticker: "GIC", sector: "Industrials" }, // Global Industrial Co.
  { ticker: "GNK", sector: "Industrials" }, // Genco Shipping & Trading Ltd.
  { ticker: "GRC", sector: "Industrials" }, // Gorman-Rupp Co. (The)
  { ticker: "GVA", sector: "Industrials" }, // Granite Construction, Inc.
  { ticker: "HAWK", sector: "Industrials" }, // Hawkeye 360, Inc.
  { ticker: "HCSG", sector: "Industrials" }, // Healthcare Services Group, Inc.
  { ticker: "HDSN", sector: "Industrials" }, // Hudson Technologies, Inc.
  { ticker: "HLIO", sector: "Industrials" }, // Helios Technologies, Inc.
  { ticker: "HLMN", sector: "Industrials" }, // Hillman Solutions Corp.
  { ticker: "HNI", sector: "Industrials" }, // HNI Corp.
  { ticker: "HOS", sector: "Industrials" }, // Hornbeck Offshore Services, Inc.
  { ticker: "HQI", sector: "Industrials" }, // HireQuest, Inc.
  { ticker: "HRI", sector: "Industrials" }, // Herc Holdings, Inc.
  { ticker: "HSHP", sector: "Industrials" }, // Himalaya Shipping Ltd.
  { ticker: "HTLD", sector: "Industrials" }, // Heartland Express, Inc.
  { ticker: "HTZ", sector: "Industrials" }, // Hertz Global Holdings, Inc.
  { ticker: "HUBG", sector: "Industrials" }, // Hub Group, Inc.
  { ticker: "HURN", sector: "Industrials" }, // Huron Consulting Group, Inc.
  { ticker: "HY", sector: "Industrials" }, // Hyster-Yale, Inc.
  { ticker: "HYLN", sector: "Industrials" }, // Hyliion Holdings Corp.
  { ticker: "IA", sector: "Industrials" }, // Innovative Solutions & Support, Inc.
  { ticker: "IBEX", sector: "Industrials" }, // IBEX Holdings Ltd.
  { ticker: "ICFI", sector: "Industrials" }, // ICF International, Inc.
  { ticker: "IIIN", sector: "Industrials" }, // Insteel Industries, Inc.
  { ticker: "INOD", sector: "Industrials" }, // Innodata, Inc.
  { ticker: "ITG", sector: "Industrials" }, // ITG, Inc.
  { ticker: "JBI", sector: "Industrials" }, // Janus International Group, Inc.
  { ticker: "JBLU", sector: "Industrials" }, // JetBlue Airways Corp.
  { ticker: "JBTM", sector: "Industrials" }, // JBT Marel Corp.
  { ticker: "JOBY", sector: "Industrials" }, // Joby Aviation, Inc.
  { ticker: "KAI", sector: "Industrials" }, // Kadant, Inc.
  { ticker: "KELYA", sector: "Industrials" }, // Kelly Services, Inc.
  { ticker: "KFRC", sector: "Industrials" }, // Kforce, Inc.
  { ticker: "KFY", sector: "Industrials" }, // Korn Ferry
  { ticker: "KMT", sector: "Industrials" }, // Kennametal, Inc.
  { ticker: "KRT", sector: "Industrials" }, // Karat Packaging, Inc.
  { ticker: "LGN", sector: "Industrials" }, // Legence Corp.
  { ticker: "LIME", sector: "Industrials" }, // Neutron Holdings, Inc.
  { ticker: "LMB", sector: "Industrials" }, // Limbach Holdings, Inc.
  { ticker: "LNN", sector: "Industrials" }, // Lindsay Corp.
  { ticker: "LQDT", sector: "Industrials" }, // Liquidity Services, Inc.
  { ticker: "LUNR", sector: "Industrials" }, // Intuitive Machines, Inc.
  { ticker: "LYTS", sector: "Industrials" }, // LSI Industries, Inc.
  { ticker: "LZ", sector: "Industrials" }, // Legalzoom.com, Inc.
  { ticker: "MAN", sector: "Industrials" }, // ManpowerGroup, Inc.
  { ticker: "MATX", sector: "Industrials" }, // Matson, Inc.
  { ticker: "MBC", sector: "Industrials" }, // Masterbrand, Inc.
  { ticker: "MEC", sector: "Industrials" }, // Mayville Engineering Co., Inc.
  { ticker: "MG", sector: "Industrials" }, // Mistras Group, Inc.
  { ticker: "MGRC", sector: "Industrials" }, // McGrath RentCorp
  { ticker: "MLKN", sector: "Industrials" }, // MillerKnoll, Inc.
  { ticker: "MLR", sector: "Industrials" }, // Miller Industries, Inc.
  { ticker: "MMS", sector: "Industrials" }, // Maximus, Inc.
  { ticker: "MOG-A", sector: "Industrials" }, // Moog, Inc.
  { ticker: "MRCY", sector: "Industrials" }, // Mercury Systems, Inc.
  { ticker: "MRTN", sector: "Industrials" }, // Marten Transport Ltd.
  { ticker: "MTRX", sector: "Industrials" }, // Matrix Service Co.
  { ticker: "MTW", sector: "Industrials" }, // Manitowoc Co., Inc. (The)
  { ticker: "MVST", sector: "Industrials" }, // Microvast Holdings, Inc.
  { ticker: "MWA", sector: "Industrials" }, // Mueller Water Products, Inc.
  { ticker: "MYRG", sector: "Industrials" }, // MYR Group, Inc.
  { ticker: "NL", sector: "Industrials" }, // NLI Holdings, Inc.
  { ticker: "NNE", sector: "Industrials" }, // NANO Nuclear Energy, Inc.
  { ticker: "NPK", sector: "Industrials" }, // National Presto Industries, Inc.
  { ticker: "NPKI", sector: "Industrials" }, // NPK International, Inc.
  { ticker: "NPO", sector: "Industrials" }, // Enpro, Inc.
  { ticker: "NPWR", sector: "Industrials" }, // Net Power, Inc.
  { ticker: "NRGV", sector: "Industrials" }, // Energy Vault Holdings, Inc.
  { ticker: "NSP", sector: "Industrials" }, // Insperity, Inc.
  { ticker: "NVRI", sector: "Industrials" }, // Enviri Corp.
  { ticker: "NWPX", sector: "Industrials" }, // NWPX Infrastructure, Inc.
  { ticker: "NX", sector: "Industrials" }, // Quanex Building Products Corp.
  { ticker: "OFLX", sector: "Industrials" }, // Omega Flex, Inc.
  { ticker: "ONT", sector: "Industrials" }, // Onterris, Inc.
  { ticker: "OPLN", sector: "Industrials" }, // OPENLANE, Inc.
  { ticker: "ORN", sector: "Industrials" }, // Orion Group Holdings, Inc.
  { ticker: "PAL", sector: "Industrials" }, // Proficient Auto Logistics, Inc.
  { ticker: "PAMT", sector: "Industrials" }, // PAMT Corp.
  { ticker: "PANL", sector: "Industrials" }, // Pangaea Logistics Solutions Ltd.
  { ticker: "PBI", sector: "Industrials" }, // Pitney Bowes, Inc.
  { ticker: "PDYN", sector: "Industrials" }, // Palladyne AI Corp.
  { ticker: "PESI", sector: "Industrials" }, // Perma-Fix Environmental Services, Inc.
  { ticker: "PKE", sector: "Industrials" }, // Park Aerospace Corp.
  { ticker: "PKOH", sector: "Industrials" }, // Park-Ohio Holdings Corp.
  { ticker: "PLOW", sector: "Industrials" }, // Douglas Dynamics, Inc.
  { ticker: "PLPC", sector: "Industrials" }, // Preformed Line Products Co.
  { ticker: "PLUG", sector: "Industrials" }, // Plug Power, Inc.
  { ticker: "PPHC", sector: "Industrials" }, // Public Policy Holding Co., Inc.
  { ticker: "PPIH", sector: "Industrials" }, // Perma-Pipe International Holdings, Inc.
  { ticker: "PRLB", sector: "Industrials" }, // Proto Labs, Inc.
  { ticker: "PSIX", sector: "Industrials" }, // Power Solutions International, Inc.
  { ticker: "QUAD", sector: "Industrials" }, // Quad/Graphics, Inc.
  { ticker: "RAIL", sector: "Industrials" }, // FreightCar America, Inc.
  { ticker: "RCAT", sector: "Industrials" }, // Red Cat Holdings, Inc.
  { ticker: "RCMT", sector: "Industrials" }, // RCM Technologies, Inc.
  { ticker: "RDW", sector: "Industrials" }, // Redwire Corp.
  { ticker: "REZI", sector: "Industrials" }, // Resideo Technologies, Inc.
  { ticker: "RFIL", sector: "Industrials" }, // RF Industries Ltd.
  { ticker: "RHLD", sector: "Industrials" }, // Resolute Holdings Management, Inc.
  { ticker: "RJET", sector: "Industrials" }, // Republic Airways Holdings, Inc.
  { ticker: "RLGT", sector: "Industrials" }, // Radiant Logistics, Inc.
  { ticker: "ROAD", sector: "Industrials" }, // Construction Partners, Inc.
  { ticker: "ROCK", sector: "Industrials" }, // Gibraltar Industries, Inc.
  { ticker: "RR", sector: "Industrials" }, // Richtech Robotics, Inc.
  { ticker: "RUN", sector: "Industrials" }, // Sunrun, Inc.
  { ticker: "RUSHA", sector: "Industrials" }, // Rush Enterprises, Inc.
  { ticker: "RUSHB", sector: "Industrials" }, // Rush Enterprises, Inc.
  { ticker: "RXO", sector: "Industrials" }, // RXO, Inc.
  { ticker: "SATL", sector: "Industrials" }, // Satellogic, Inc.
  { ticker: "SB", sector: "Industrials" }, // Safe Bulkers, Inc.
  { ticker: "SHIM", sector: "Industrials" }, // Shimmick Corp.
  { ticker: "SHLS", sector: "Industrials" }, // Shoals Technologies Group, Inc.
  { ticker: "SIDU", sector: "Industrials" }, // Sidus Space, Inc.
  { ticker: "SKYH", sector: "Industrials" }, // Sky Harbour Group Corp.
  { ticker: "SKYW", sector: "Industrials" }, // SkyWest, Inc.
  { ticker: "SMR", sector: "Industrials" }, // NuScale Power Corp.
  { ticker: "SPCE", sector: "Industrials" }, // Virgin Galactic Holdings, Inc.
  { ticker: "SPIR", sector: "Industrials" }, // Spire Global, Inc.
  { ticker: "SXI", sector: "Industrials" }, // Standex International Corp.
  { ticker: "TATT", sector: "Industrials" }, // TAT Technologies Ltd.
  { ticker: "TAYD", sector: "Industrials" }, // Taylor Devices, Inc.
  { ticker: "TBI", sector: "Industrials" }, // TrueBlue, Inc.
  { ticker: "TE", sector: "Industrials" }, // T1 Energy, Inc.
  { ticker: "TEX", sector: "Industrials" }, // Terex Corp.
  { ticker: "TGLS", sector: "Industrials" }, // Tecnoglass Holdings, Inc.
  { ticker: "TIC", sector: "Industrials" }, // TIC Solutions, Inc.
  { ticker: "TILE", sector: "Industrials" }, // Interface, Inc.
  { ticker: "TITN", sector: "Industrials" }, // Titan Machinery, Inc.
  { ticker: "TNC", sector: "Industrials" }, // Tennant Co.
  { ticker: "TNET", sector: "Industrials" }, // TriNet Group, Inc.
  { ticker: "TPC", sector: "Industrials" }, // Tutor Perini Corp.
  { ticker: "TRN", sector: "Industrials" }, // Trinity Industries, Inc.
  { ticker: "TRNS", sector: "Industrials" }, // Transcat, Inc.
  { ticker: "TWI", sector: "Industrials" }, // Titan International, Inc.
  { ticker: "TWIN", sector: "Industrials" }, // Twin Disc, Inc.
  { ticker: "UFPI", sector: "Industrials" }, // UFP Industries, Inc.
  { ticker: "ULCC", sector: "Industrials" }, // Frontier Group Holdings, Inc.
  { ticker: "ULH", sector: "Industrials" }, // Universal Logistics Holdings, Inc.
  { ticker: "UNF", sector: "Industrials" }, // UniFirst Corp.
  { ticker: "UP", sector: "Industrials" }, // Wheels Up Experience, Inc.
  { ticker: "UPWK", sector: "Industrials" }, // Upwork, Inc.
  { ticker: "VATE", sector: "Industrials" }, // INNOVATE Corp.
  { ticker: "VOYG", sector: "Industrials" }, // Voyager Technologies, Inc.
  { ticker: "VRRM", sector: "Industrials" }, // Verra Mobility Corp.
  { ticker: "VSEC", sector: "Industrials" }, // VSE Corp.
  { ticker: "VSTS", sector: "Industrials" }, // Vestis Corp.
  { ticker: "VVX", sector: "Industrials" }, // V2X, Inc.
  { ticker: "WERN", sector: "Industrials" }, // Werner Enterprises, Inc.
  { ticker: "WLDN", sector: "Industrials" }, // Willdan Group, Inc.
  { ticker: "WLFC", sector: "Industrials" }, // Willis Lease Finance Corp.
  { ticker: "WNC", sector: "Industrials" }, // Wabash National Corp.
  { ticker: "WOR", sector: "Industrials" }, // Worthington Enterprises, Inc.
  { ticker: "XMTR", sector: "Industrials" }, // Xometry, Inc.
  { ticker: "YSS", sector: "Industrials" }, // York Space Systems, Inc.
  { ticker: "ZWS", sector: "Industrials" }, // Zurn Elkay Water Solutions Corp.
  // ── Information Technology ──
  { ticker: "ACIW", sector: "Information Technology" }, // ACI Worldwide, Inc.
  { ticker: "ACLS", sector: "Information Technology" }, // Axcelis Technologies, Inc.
  { ticker: "ACMR", sector: "Information Technology" }, // ACM Research, Inc.
  { ticker: "ADEA", sector: "Information Technology" }, // Adeia, Inc.
  { ticker: "ADIG", sector: "Information Technology" }, // ADI Global Distribution, Inc.
  { ticker: "ADTN", sector: "Information Technology" }, // ADTRAN Holdings, Inc.
  { ticker: "AEHR", sector: "Information Technology" }, // Aehr Test Systems
  { ticker: "AEVA", sector: "Information Technology" }, // Aeva Technologies, Inc.
  { ticker: "AGYS", sector: "Information Technology" }, // Agilysys, Inc.
  { ticker: "AI", sector: "Information Technology" }, // C3.ai, Inc.
  { ticker: "AIOT", sector: "Information Technology" }, // Powerfleet, Inc.
  { ticker: "AIP", sector: "Information Technology" }, // Arteris, Inc.
  { ticker: "ALKT", sector: "Information Technology" }, // Alkami Technology, Inc.
  { ticker: "ALMU", sector: "Information Technology" }, // Aeluma, Inc.
  { ticker: "ALRM", sector: "Information Technology" }, // Alarm.com Holdings, Inc.
  { ticker: "AMBA", sector: "Information Technology" }, // Ambarella, Inc.
  { ticker: "AMBQ", sector: "Information Technology" }, // Ambiq Micro, Inc.
  { ticker: "AMPL", sector: "Information Technology" }, // Amplitude, Inc.
  { ticker: "AOSL", sector: "Information Technology" }, // Alpha & Omega Semiconductor Ltd.
  { ticker: "APPN", sector: "Information Technology" }, // Appian Corp.
  { ticker: "APPS", sector: "Information Technology" }, // Digital Turbine, Inc.
  { ticker: "ARLO", sector: "Information Technology" }, // Arlo Technologies, Inc.
  { ticker: "ASAN", sector: "Information Technology" }, // Asana, Inc.
  { ticker: "ASYS", sector: "Information Technology" }, // Amtech Systems, Inc.
  { ticker: "ATEN", sector: "Information Technology" }, // A10 Networks, Inc.
  { ticker: "ATOM", sector: "Information Technology" }, // Atomera, Inc.
  { ticker: "AVNW", sector: "Information Technology" }, // Aviat Networks, Inc.
  { ticker: "AVPT", sector: "Information Technology" }, // AvePoint, Inc.
  { ticker: "AXTI", sector: "Information Technology" }, // AXT, Inc.
  { ticker: "BBAI", sector: "Information Technology" }, // BigBear.ai Holdings, Inc.
  { ticker: "BDC", sector: "Information Technology" }, // Belden, Inc.
  { ticker: "BELFA", sector: "Information Technology" }, // Bel Fuse, Inc.
  { ticker: "BELFB", sector: "Information Technology" }, // Bel Fuse, Inc.
  { ticker: "BHE", sector: "Information Technology" }, // Benchmark Electronics, Inc.
  { ticker: "BKTI", sector: "Information Technology" }, // BK Technologies Corp.
  { ticker: "BL", sector: "Information Technology" }, // BlackLine, Inc.
  { ticker: "BLKB", sector: "Information Technology" }, // Blackbaud, Inc.
  { ticker: "BLND", sector: "Information Technology" }, // Blend Labs, Inc.
  { ticker: "BLZE", sector: "Information Technology" }, // Backblaze, Inc.
  { ticker: "BMI", sector: "Information Technology" }, // Badger Meter, Inc.
  { ticker: "BNAI", sector: "Information Technology" }, // Brand Engagement Network, Inc.
  { ticker: "BOX", sector: "Information Technology" }, // Box, Inc.
  { ticker: "BRUN", sector: "Information Technology" }, // Boost Run, Inc.
  { ticker: "BRZE", sector: "Information Technology" }, // Braze, Inc.
  { ticker: "BTBT", sector: "Information Technology" }, // Bit Digital, Inc.
  { ticker: "BTDR", sector: "Information Technology" }, // Bitdeer Technologies Group
  { ticker: "BZAI", sector: "Information Technology" }, // Blaize Holdings, Inc.
  { ticker: "CALX", sector: "Information Technology" }, // Calix, Inc.
  { ticker: "CCSI", sector: "Information Technology" }, // Consensus Cloud Solutions, Inc.
  { ticker: "CD", sector: "Information Technology" }, // Chaince Digital Holdings, Inc.
  { ticker: "CEVA", sector: "Information Technology" }, // CEVA, Inc.
  { ticker: "CIFR", sector: "Information Technology" }, // Cipher Digital, Inc.
  { ticker: "CLFD", sector: "Information Technology" }, // Clearfield, Inc.
  { ticker: "CLMB", sector: "Information Technology" }, // Climb Global Solutions, Inc.
  { ticker: "CLSK", sector: "Information Technology" }, // Cleanspark, Inc.
  { ticker: "CLVT", sector: "Information Technology" }, // Clarivate plc
  { ticker: "CMRC", sector: "Information Technology" }, // Commerce.com, Inc.
  { ticker: "CNXN", sector: "Information Technology" }, // PC Connection, Inc.
  { ticker: "COHU", sector: "Information Technology" }, // Cohu, Inc.
  { ticker: "CORZ", sector: "Information Technology" }, // Core Scientific, Inc.
  { ticker: "CRNC", sector: "Information Technology" }, // Cerence, Inc.
  { ticker: "CRSR", sector: "Information Technology" }, // Corsair Gaming, Inc.
  { ticker: "CSIQ", sector: "Information Technology" }, // Canadian Solar, Inc.
  { ticker: "CSQR", sector: "Information Technology" }, // Csquare, Inc.
  { ticker: "CTS", sector: "Information Technology" }, // CTS Corp.
  { ticker: "CVLT", sector: "Information Technology" }, // Commvault Systems, Inc.
  { ticker: "CXDO", sector: "Information Technology" }, // Crexendo, Inc.
  { ticker: "CXM", sector: "Information Technology" }, // Sprinklr, Inc.
  { ticker: "CXT", sector: "Information Technology" }, // Crane NXT Co.
  { ticker: "DAKT", sector: "Information Technology" }, // Daktronics, Inc.
  { ticker: "DBD", sector: "Information Technology" }, // Diebold Nixdorf, Inc.
  { ticker: "DGII", sector: "Information Technology" }, // Digi International, Inc.
  { ticker: "DIOD", sector: "Information Technology" }, // Diodes, Inc.
  { ticker: "DJCO", sector: "Information Technology" }, // Daily Journal Corp.
  { ticker: "DLO", sector: "Information Technology" }, // Dlocal Ltd.
  { ticker: "DMRC", sector: "Information Technology" }, // Digimarc Corp.
  { ticker: "DSP", sector: "Information Technology" }, // Viant Technology, Inc.
  { ticker: "DUOT", sector: "Information Technology" }, // Duos Technologies Group, Inc.
  { ticker: "DXC", sector: "Information Technology" }, // DXC Technology Co.
  { ticker: "EFOR", sector: "Information Technology" }, // Everforth, Inc.
  { ticker: "EGAN", sector: "Information Technology" }, // eGain Corp.
  { ticker: "EGHT", sector: "Information Technology" }, // 8x8, Inc.
  { ticker: "EVCM", sector: "Information Technology" }, // EverCommerce, Inc.
  { ticker: "EVLV", sector: "Information Technology" }, // Evolv Technologies Holdings, Inc.
  { ticker: "EXTR", sector: "Information Technology" }, // Extreme Networks, Inc.
  { ticker: "FEIM", sector: "Information Technology" }, // Frequency Electronics, Inc.
  { ticker: "FIVN", sector: "Information Technology" }, // Five9, Inc.
  { ticker: "FROG", sector: "Information Technology" }, // JFrog Ltd.
  { ticker: "FRSH", sector: "Information Technology" }, // Freshworks, Inc.
  { ticker: "FSLY", sector: "Information Technology" }, // Fastly, Inc.
  { ticker: "GDYN", sector: "Information Technology" }, // Grid Dynamics Holdings, Inc.
  { ticker: "GLOB", sector: "Information Technology" }, // Globant SA
  { ticker: "GPGI", sector: "Information Technology" }, // GPGI, Inc.
  { ticker: "GPRO", sector: "Information Technology" }, // GoPro, Inc.
  { ticker: "GSIT", sector: "Information Technology" }, // GSI Technology, Inc.
  { ticker: "GTM", sector: "Information Technology" }, // ZoomInfo Technologies, Inc.
  { ticker: "HCKT", sector: "Information Technology" }, // Hackett Group, Inc. (The)
  { ticker: "HLIT", sector: "Information Technology" }, // Harmonic, Inc.
  { ticker: "HUCK", sector: "Information Technology" }, // Huckleberry ai, Inc.
  { ticker: "HUT", sector: "Information Technology" }, // Hut 8 Corp.
  { ticker: "ICHR", sector: "Information Technology" }, // Ichor Holdings Ltd.
  { ticker: "IDCC", sector: "Information Technology" }, // InterDigital, Inc.
  { ticker: "IDN", sector: "Information Technology" }, // Intellicheck, Inc.
  { ticker: "III", sector: "Information Technology" }, // Information Services Group, Inc.
  { ticker: "IIIV", sector: "Information Technology" }, // I3 Verticals, Inc.
  { ticker: "IMMR", sector: "Information Technology" }, // Immersion Corp.
  { ticker: "INDI", sector: "Information Technology" }, // indie Semiconductor, Inc.
  { ticker: "INFQ", sector: "Information Technology" }, // Infleqtion, Inc.
  { ticker: "INSG", sector: "Information Technology" }, // Inseego Corp.
  { ticker: "INTA", sector: "Information Technology" }, // Intapp, Inc.
  { ticker: "INTT", sector: "Information Technology" }, // inTEST Corp.
  { ticker: "ITRI", sector: "Information Technology" }, // Itron, Inc.
  { ticker: "KE", sector: "Information Technology" }, // Kimball Electronics, Inc.
  { ticker: "KEEL", sector: "Information Technology" }, // Keel Infrastructure Corp.
  { ticker: "KLIC", sector: "Information Technology" }, // Kulicke & Soffa Industries, Inc.
  { ticker: "KLTR", sector: "Information Technology" }, // Kaltura, Inc.
  { ticker: "KN", sector: "Information Technology" }, // Knowles Corp.
  { ticker: "KODK", sector: "Information Technology" }, // Eastman Kodak Co.
  { ticker: "KOPN", sector: "Information Technology" }, // Kopin Corp.
  { ticker: "LASR", sector: "Information Technology" }, // nLight, Inc.
  { ticker: "LAW", sector: "Information Technology" }, // CS Disco, Inc.
  { ticker: "LIF", sector: "Information Technology" }, // Life360, Inc.
  { ticker: "LPTH", sector: "Information Technology" }, // LightPath Technologies, Inc.
  { ticker: "LTRX", sector: "Information Technology" }, // Lantronix, Inc.
  { ticker: "MARA", sector: "Information Technology" }, // MARA Holdings, Inc.
  { ticker: "MASS", sector: "Information Technology" }, // 908 Devices, Inc.
  { ticker: "MEI", sector: "Information Technology" }, // Methode Electronics, Inc.
  { ticker: "MIR", sector: "Information Technology" }, // Mirion Technologies, Inc.
  { ticker: "MITK", sector: "Information Technology" }, // Mitek Systems, Inc.
  { ticker: "MNTN", sector: "Information Technology" }, // MNTN, Inc.
  { ticker: "MPTI", sector: "Information Technology" }, // M-Tron Industries, Inc.
  { ticker: "MRAM", sector: "Information Technology" }, // Everspin Technologies, Inc.
  { ticker: "MXL", sector: "Information Technology" }, // MaxLinear, Inc.
  { ticker: "NABL", sector: "Information Technology" }, // N-able, Inc.
  { ticker: "NCNO", sector: "Information Technology" }, // nCino, Inc.
  { ticker: "NN", sector: "Information Technology" }, // NextNav, Inc.
  { ticker: "NOVT", sector: "Information Technology" }, // Novanta, Inc.
  { ticker: "NSIT", sector: "Information Technology" }, // Insight Enterprises, Inc.
  { ticker: "NSSC", sector: "Information Technology" }, // Napco Security Technologies, Inc.
  { ticker: "NTCT", sector: "Information Technology" }, // NetScout Systems, Inc.
  { ticker: "NTGR", sector: "Information Technology" }, // NETGEAR, Inc.
  { ticker: "NUAI", sector: "Information Technology" }, // New Era Energy & Digital, Inc.
  { ticker: "NVEC", sector: "Information Technology" }, // NVE Corp.
  { ticker: "NVTS", sector: "Information Technology" }, // Navitas Semiconductor Corp.
  { ticker: "ONDS", sector: "Information Technology" }, // Ondas, Inc.
  { ticker: "OOMA", sector: "Information Technology" }, // Ooma, Inc.
  { ticker: "OPTX", sector: "Information Technology" }, // Syntec Optics Holdings, Inc.
  { ticker: "OSIS", sector: "Information Technology" }, // OSI Systems, Inc.
  { ticker: "OSPN", sector: "Information Technology" }, // OneSpan, Inc.
  { ticker: "OSS", sector: "Information Technology" }, // One Stop Systems, Inc.
  { ticker: "OUST", sector: "Information Technology" }, // Ouster, Inc.
  { ticker: "PAR", sector: "Information Technology" }, // PAR Technology Corp.
  { ticker: "PAY", sector: "Information Technology" }, // Paymentus Holdings, Inc.
  { ticker: "PD", sector: "Information Technology" }, // PagerDuty, Inc.
  { ticker: "PDFS", sector: "Information Technology" }, // PDF Solutions, Inc.
  { ticker: "PENG", sector: "Information Technology" }, // Penguin Solutions, Inc.
  { ticker: "PI", sector: "Information Technology" }, // Impinj, Inc.
  { ticker: "PLAB", sector: "Information Technology" }, // Photronics, Inc.
  { ticker: "PLUS", sector: "Information Technology" }, // ePlus, Inc.
  { ticker: "PLXS", sector: "Information Technology" }, // Plexus Corp.
  { ticker: "PMTS", sector: "Information Technology" }, // CPI Card Group, Inc.
  { ticker: "POWI", sector: "Information Technology" }, // Power Integrations, Inc.
  { ticker: "PRCH", sector: "Information Technology" }, // Porch Group, Inc.
  { ticker: "PRGS", sector: "Information Technology" }, // Progress Software Corp.
  { ticker: "QBTS", sector: "Information Technology" }, // D-Wave Quantum, Inc.
  { ticker: "QLYS", sector: "Information Technology" }, // Qualys, Inc.
  { ticker: "QTWO", sector: "Information Technology" }, // Q2 Holdings, Inc.
  { ticker: "QUBT", sector: "Information Technology" }, // Quantum Computing, Inc.
  { ticker: "QUIK", sector: "Information Technology" }, // QuickLogic Corp.
  { ticker: "RBBN", sector: "Information Technology" }, // Ribbon Communications, Inc.
  { ticker: "RDVT", sector: "Information Technology" }, // Red Violet, Inc.
  { ticker: "RDZN", sector: "Information Technology" }, // Roadzen, Inc.
  { ticker: "RELL", sector: "Information Technology" }, // Richardson Electronics Ltd.
  { ticker: "RGTI", sector: "Information Technology" }, // Rigetti Computing, Inc.
  { ticker: "RIOT", sector: "Information Technology" }, // Riot Platforms, Inc.
  { ticker: "RMNI", sector: "Information Technology" }, // Rimini Street, Inc.
  { ticker: "ROG", sector: "Information Technology" }, // Rogers Corp.
  { ticker: "RPD", sector: "Information Technology" }, // Rapid7, Inc.
  { ticker: "RXT", sector: "Information Technology" }, // Rackspace Technology, Inc.
  { ticker: "SCSC", sector: "Information Technology" }, // ScanSource, Inc.
  { ticker: "SHAZ", sector: "Information Technology" }, // SharonAI Holdings, Inc.
  { ticker: "SLAB", sector: "Information Technology" }, // Silicon Laboratories, Inc.
  { ticker: "SMRT", sector: "Information Technology" }, // SmartRent, Inc.
  { ticker: "SOUN", sector: "Information Technology" }, // SoundHound AI, Inc.
  { ticker: "SPSC", sector: "Information Technology" }, // SPS Commerce, Inc.
  { ticker: "SPT", sector: "Information Technology" }, // Sprout Social, Inc.
  { ticker: "SVCO", sector: "Information Technology" }, // Silvaco Group, Inc.
  { ticker: "SWMR", sector: "Information Technology" }, // Swarmer, Inc.
  { ticker: "SYNA", sector: "Information Technology" }, // Synaptics, Inc.
  { ticker: "TBCH", sector: "Information Technology" }, // Turtle Beach Corp.
  { ticker: "TCX", sector: "Information Technology" }, // Tucows, Inc.
  { ticker: "TDC", sector: "Information Technology" }, // Teradata Corp.
  { ticker: "TENB", sector: "Information Technology" }, // Tenable Holdings, Inc.
  { ticker: "TLS", sector: "Information Technology" }, // Telos Corp.
  { ticker: "TOYO", sector: "Information Technology" }, // Toyo Co. Ltd.
  { ticker: "TRAK", sector: "Information Technology" }, // ReposiTrak, Inc.
  { ticker: "TSSI", sector: "Information Technology" }, // TSS, Inc.
  { ticker: "TTAN", sector: "Information Technology" }, // ServiceTitan, Inc.
  { ticker: "TYGO", sector: "Information Technology" }, // Tigo Energy, Inc.
  { ticker: "UCTT", sector: "Information Technology" }, // Ultra Clean Holdings, Inc.
  { ticker: "UIS", sector: "Information Technology" }, // Unisys Corp.
  { ticker: "UMAC", sector: "Information Technology" }, // Unusual Machines, Inc.
  { ticker: "VECO", sector: "Information Technology" }, // Veeco Instruments, Inc.
  { ticker: "VELO", sector: "Information Technology" }, // Velo3D, Inc.
  { ticker: "VERI", sector: "Information Technology" }, // Veritone, Inc.
  { ticker: "VERX", sector: "Information Technology" }, // Vertex, Inc.
  { ticker: "VIA", sector: "Information Technology" }, // Via Transportation, Inc.
  { ticker: "VISN", sector: "Information Technology" }, // Vistance Networks, Inc.
  { ticker: "VPG", sector: "Information Technology" }, // Vishay Precision Group, Inc.
  { ticker: "VRNS", sector: "Information Technology" }, // Varonis Systems, Inc.
  { ticker: "VSAT", sector: "Information Technology" }, // Viasat, Inc.
  { ticker: "VSH", sector: "Information Technology" }, // Vishay Intertechnology, Inc.
  { ticker: "VUZI", sector: "Information Technology" }, // Vuzix Corp.
  { ticker: "VYX", sector: "Information Technology" }, // NCR Voyix Corp.
  { ticker: "WATT", sector: "Information Technology" }, // Energous Corp.
  { ticker: "WK", sector: "Information Technology" }, // Workiva, Inc.
  { ticker: "WOLF", sector: "Information Technology" }, // Wolfspeed, Inc.
  { ticker: "WYFI", sector: "Information Technology" }, // Whitefiber, Inc.
  { ticker: "XMAX", sector: "Information Technology" }, // XMAX, Inc.
  { ticker: "XPER", sector: "Information Technology" }, // Xperi, Inc.
  { ticker: "XRX", sector: "Information Technology" }, // Xerox Holdings Corp.
  { ticker: "YEXT", sector: "Information Technology" }, // Yext, Inc.
  { ticker: "YOU", sector: "Information Technology" }, // Clear Secure, Inc.
  { ticker: "ZENA", sector: "Information Technology" }, // ZenaTech, Inc.
  { ticker: "ZETA", sector: "Information Technology" }, // Zeta Global Holdings Corp.
  { ticker: "ZSQR", sector: "Information Technology" }, // Z Squared, Inc.
  // ── Materials ──
  { ticker: "ABAT", sector: "Materials" }, // American Battery Technology Co.
  { ticker: "ALOY", sector: "Materials" }, // REalloys, Inc.
  { ticker: "ALTO", sector: "Materials" }, // Alto Ingredients, Inc.
  { ticker: "AMBP", sector: "Materials" }, // Ardagh Metal Packaging SA
  { ticker: "AMR", sector: "Materials" }, // Alpha Metallurgical Resources, Inc.
  { ticker: "AMTX", sector: "Materials" }, // Aemetis, Inc.
  { ticker: "ASH", sector: "Materials" }, // Ashland, Inc.
  { ticker: "ASIX", sector: "Materials" }, // AdvanSix, Inc.
  { ticker: "ASPI", sector: "Materials" }, // ASP Isotopes, Inc.
  { ticker: "ASPN", sector: "Materials" }, // Aspen Aerogels, Inc.
  { ticker: "AVNT", sector: "Materials" }, // Avient Corp.
  { ticker: "BCPC", sector: "Materials" }, // Balchem Corp.
  { ticker: "CBT", sector: "Materials" }, // Cabot Corp.
  { ticker: "CC", sector: "Materials" }, // Chemours Co. (The)
  { ticker: "CENX", sector: "Materials" }, // Century Aluminum Co.
  { ticker: "CLW", sector: "Materials" }, // Clearwater Paper Corp.
  { ticker: "CMC", sector: "Materials" }, // Commercial Metals Co.
  { ticker: "CMCL", sector: "Materials" }, // Caledonia Mining Corp. plc
  { ticker: "CMP", sector: "Materials" }, // Compass Minerals International, Inc.
  { ticker: "CMT", sector: "Materials" }, // Core Molding Technologies, Inc.
  { ticker: "CRML", sector: "Materials" }, // Critical Metals Corp.
  { ticker: "CSTM", sector: "Materials" }, // Constellium SE
  { ticker: "CTGO", sector: "Materials" }, // Contango Silver & Gold, Inc.
  { ticker: "DC", sector: "Materials" }, // Dakota Gold Corp.
  { ticker: "ECVT", sector: "Materials" }, // Ecovyst, Inc.
  { ticker: "ELE", sector: "Materials" }, // Elemental Royalty Corp.
  { ticker: "FMC", sector: "Materials" }, // FMC Corp.
  { ticker: "FRD", sector: "Materials" }, // Friedman Industries, Inc.
  { ticker: "FTK", sector: "Materials" }, // Flotek Industries, Inc.
  { ticker: "FUL", sector: "Materials" }, // HB Fuller Co.
  { ticker: "GEF", sector: "Materials" }, // Greif, Inc.
  { ticker: "GSM", sector: "Materials" }, // Ferroglobe plc
  { ticker: "HCC", sector: "Materials" }, // Warrior Met Coal, Inc.
  { ticker: "HUN", sector: "Materials" }, // Huntsman Corp.
  { ticker: "HWKN", sector: "Materials" }, // Hawkins, Inc.
  { ticker: "HYMC", sector: "Materials" }, // Hycroft Mining Holding Corp.
  { ticker: "IDR", sector: "Materials" }, // Idaho Strategic Resources, Inc.
  { ticker: "IE", sector: "Materials" }, // Ivanhoe Electric, Inc.
  { ticker: "IOSP", sector: "Materials" }, // Innospec, Inc.
  { ticker: "IPI", sector: "Materials" }, // Intrepid Potash, Inc.
  { ticker: "KALU", sector: "Materials" }, // Kaiser Aluminum Corp.
  { ticker: "KNF", sector: "Materials" }, // Knife River Corp.
  { ticker: "KOP", sector: "Materials" }, // Koppers Holdings, Inc.
  { ticker: "KRO", sector: "Materials" }, // Kronos Worldwide, Inc.
  { ticker: "KWR", sector: "Materials" }, // Quaker Chemical Corp.
  { ticker: "LODE", sector: "Materials" }, // Comstock, Inc.
  { ticker: "LWLG", sector: "Materials" }, // Lightwave Logic, Inc.
  { ticker: "LXU", sector: "Materials" }, // LSB Industries, Inc.
  { ticker: "LZM", sector: "Materials" }, // Lifezone Metals Ltd.
  { ticker: "MAGN", sector: "Materials" }, // Magnera Corp.
  { ticker: "MATV", sector: "Materials" }, // Mativ Holdings, Inc.
  { ticker: "METC", sector: "Materials" }, // Ramaco Resources, Inc.
  { ticker: "METCB", sector: "Materials" }, // Ramaco Resources, Inc.
  { ticker: "MTRN", sector: "Materials" }, // Materion Corp.
  { ticker: "MTUS", sector: "Materials" }, // Metallus, Inc.
  { ticker: "MTX", sector: "Materials" }, // Minerals Technologies, Inc.
  { ticker: "MUX", sector: "Materials" }, // McEwen, Inc.
  { ticker: "MYE", sector: "Materials" }, // Myers Industries, Inc.
  { ticker: "NB", sector: "Materials" }, // NioCorp Developments Ltd.
  { ticker: "NG", sector: "Materials" }, // Novagold Resources, Inc.
  { ticker: "NGVT", sector: "Materials" }, // Ingevity Corp.
  { ticker: "OEC", sector: "Materials" }, // Orion SA
  { ticker: "OI", sector: "Materials" }, // O-I Glass, Inc.
  { ticker: "PACK", sector: "Materials" }, // Ranpak Holdings Corp.
  { ticker: "PCT", sector: "Materials" }, // PureCycle Technologies, Inc.
  { ticker: "PPTA", sector: "Materials" }, // Perpetua Resources Corp.
  { ticker: "PRM", sector: "Materials" }, // Perimeter Solutions, Inc.
  { ticker: "REA", sector: "Materials" }, // Rare Earths Americas, Inc.
  { ticker: "RYAM", sector: "Materials" }, // Rayonier Advanced Materials, Inc.
  { ticker: "RYZ", sector: "Materials" }, // Ryerson Holding Corp.
  { ticker: "SBMT", sector: "Materials" }, // Silver Bow Mining Corp.
  { ticker: "SCL", sector: "Materials" }, // Stepan Co.
  { ticker: "SLVM", sector: "Materials" }, // Sylvamo Corp.
  { ticker: "SMID", sector: "Materials" }, // Smith-Midland Corp.
  { ticker: "SSMR", sector: "Materials" }, // Sunshine Silver Mining & Refining Co.
  { ticker: "SSRM", sector: "Materials" }, // SSR Mining, Inc.
  { ticker: "SXC", sector: "Materials" }, // SunCoke Energy, Inc.
  { ticker: "SXT", sector: "Materials" }, // Sensient Technologies Corp.
  { ticker: "TG", sector: "Materials" }, // Tredegar Corp.
  { ticker: "TROX", sector: "Materials" }, // Tronox Holdings plc
  { ticker: "TRS", sector: "Materials" }, // TriMas Corp.
  { ticker: "TTAM", sector: "Materials" }, // Titan America SA
  { ticker: "UAMY", sector: "Materials" }, // United States Antimony Corp.
  { ticker: "USAR", sector: "Materials" }, // USA Rare Earth, Inc.
  { ticker: "USAU", sector: "Materials" }, // US Gold Corp.
  { ticker: "USGO", sector: "Materials" }, // US Goldmining, Inc.
  { ticker: "USLM", sector: "Materials" }, // United States Lime & Minerals, Inc.
  { ticker: "VGZ", sector: "Materials" }, // Vista Gold Corp.
  { ticker: "VHI", sector: "Materials" }, // Valhi, Inc.
  { ticker: "VOXR", sector: "Materials" }, // Vox Royalty Corp.
  { ticker: "WS", sector: "Materials" }, // Worthington Steel, Inc.
  // ── Real Estate ──
  { ticker: "AAT", sector: "Real Estate" }, // American Assets Trust, Inc.
  { ticker: "AGNT", sector: "Real Estate" }, // AGNT, Inc.
  { ticker: "AHRT", sector: "Real Estate" }, // AH Realty Trust, Inc.
  { ticker: "AKR", sector: "Real Estate" }, // Acadia Realty Trust
  { ticker: "ALX", sector: "Real Estate" }, // Alexander's, Inc.
  { ticker: "APLE", sector: "Real Estate" }, // Apple Hospitality REIT, Inc.
  { ticker: "ARL", sector: "Real Estate" }, // American Realty Investors, Inc.
  { ticker: "BDN", sector: "Real Estate" }, // Brandywine Realty Trust
  { ticker: "BFS", sector: "Real Estate" }, // Saul Centers, Inc.
  { ticker: "BHR", sector: "Real Estate" }, // Braemar Hotels & Resorts, Inc.
  { ticker: "BNL", sector: "Real Estate" }, // Broadstone Net Lease, Inc.
  { ticker: "BRT", sector: "Real Estate" }, // BRT Apartments Corp.
  { ticker: "BXDC", sector: "Real Estate" }, // Blackstone Digital Infrastructure Trust, Inc.
  { ticker: "CBL", sector: "Real Estate" }, // CBL & Associates Properties, Inc.
  { ticker: "CDP", sector: "Real Estate" }, // COPT Defense Properties
  { ticker: "CHCI", sector: "Real Estate" }, // Comstock Holding Cos., Inc.
  { ticker: "CHCT", sector: "Real Estate" }, // Community Healthcare Trust, Inc.
  { ticker: "CLDT", sector: "Real Estate" }, // Chatham Lodging Trust
  { ticker: "COMP", sector: "Real Estate" }, // Compass, Inc.
  { ticker: "CSR", sector: "Real Estate" }, // Centerspace
  { ticker: "CTO", sector: "Real Estate" }, // CTO Realty Growth, Inc.
  { ticker: "CTRE", sector: "Real Estate" }, // CareTrust REIT, Inc.
  { ticker: "CURB", sector: "Real Estate" }, // Curbline Properties Corp.
  { ticker: "CWK", sector: "Real Estate" }, // Cushman & Wakefield Ltd.
  { ticker: "DEA", sector: "Real Estate" }, // Easterly Government Properties, Inc.
  { ticker: "DEI", sector: "Real Estate" }, // Douglas Emmett, Inc.
  { ticker: "DHC", sector: "Real Estate" }, // Diversified Healthcare Trust
  { ticker: "DOUG", sector: "Real Estate" }, // Douglas Elliman, Inc.
  { ticker: "DRH", sector: "Real Estate" }, // DiamondRock Hospitality Co.
  { ticker: "EPRT", sector: "Real Estate" }, // Essential Properties Realty Trust, Inc.
  { ticker: "ESRT", sector: "Real Estate" }, // Empire State Realty Trust, Inc.
  { ticker: "FCPT", sector: "Real Estate" }, // Four Corners Property Trust, Inc.
  { ticker: "FOR", sector: "Real Estate" }, // Forestar Group, Inc.
  { ticker: "FPI", sector: "Real Estate" }, // Farmland Partners, Inc.
  { ticker: "FRPH", sector: "Real Estate" }, // FRP Holdings, Inc.
  { ticker: "FVR", sector: "Real Estate" }, // FrontView REIT, Inc.
  { ticker: "GNL", sector: "Real Estate" }, // Global Net Lease, Inc.
  { ticker: "GOOD", sector: "Real Estate" }, // Gladstone Commercial Corp.
  { ticker: "GTY", sector: "Real Estate" }, // Getty Realty Corp.
  { ticker: "HIW", sector: "Real Estate" }, // Highwoods Properties, Inc.
  { ticker: "HPP", sector: "Real Estate" }, // Hudson Pacific Properties, Inc.
  { ticker: "IIPR", sector: "Real Estate" }, // Innovative Industrial Properties, Inc.
  { ticker: "ILPT", sector: "Real Estate" }, // Industrial Logistics Properties Trust
  { ticker: "INN", sector: "Real Estate" }, // Summit Hotel Properties, Inc.
  { ticker: "IRT", sector: "Real Estate" }, // Independence Realty Trust, Inc.
  { ticker: "IVT", sector: "Real Estate" }, // InvenTrust Properties Corp.
  { ticker: "JBGS", sector: "Real Estate" }, // JBG SMITH Properties
  { ticker: "JOE", sector: "Real Estate" }, // St. Joe Co. (The)
  { ticker: "KRG", sector: "Real Estate" }, // Kite Realty Group Trust
  { ticker: "LAND", sector: "Real Estate" }, // Gladstone Land Corp.
  { ticker: "LTC", sector: "Real Estate" }, // LTC Properties, Inc.
  { ticker: "MAC", sector: "Real Estate" }, // Macerich Co. (The)
  { ticker: "MLP", sector: "Real Estate" }, // Maui Land & Pineapple Co., Inc.
  { ticker: "MMI", sector: "Real Estate" }, // Marcus & Millichap, Inc.
  { ticker: "NHI", sector: "Real Estate" }, // National Health Investors, Inc.
  { ticker: "NHP", sector: "Real Estate" }, // National Healthcare Properties, Inc.
  { ticker: "NLOP", sector: "Real Estate" }, // NET Lease Office Properties
  { ticker: "NMRK", sector: "Real Estate" }, // Newmark Group, Inc.
  { ticker: "NTST", sector: "Real Estate" }, // NETSTREIT Corp.
  { ticker: "NXDT", sector: "Real Estate" }, // NexPoint Diversified Real Estate Trust
  { ticker: "NXRT", sector: "Real Estate" }, // NexPoint Residential Trust, Inc.
  { ticker: "OLP", sector: "Real Estate" }, // One Liberty Properties, Inc.
  { ticker: "ONL", sector: "Real Estate" }, // Orion Properties, Inc.
  { ticker: "OPEN", sector: "Real Estate" }, // Opendoor Technologies, Inc.
  { ticker: "OUT", sector: "Real Estate" }, // Outfront Media, Inc.
  { ticker: "PDM", sector: "Real Estate" }, // Piedmont Realty Trust, Inc.
  { ticker: "PEB", sector: "Real Estate" }, // Pebblebrook Hotel Trust
  { ticker: "PECO", sector: "Real Estate" }, // Phillips Edison & Co., Inc.
  { ticker: "PINE", sector: "Real Estate" }, // Alpine Income Property Trust, Inc.
  { ticker: "PK", sector: "Real Estate" }, // Park Hotels & Resorts, Inc.
  { ticker: "PSTL", sector: "Real Estate" }, // Postal Realty Trust, Inc.
  { ticker: "REAX", sector: "Real Estate" }, // Real REMAX Group, Inc.
  { ticker: "RHP", sector: "Real Estate" }, // Ryman Hospitality Properties, Inc.
  { ticker: "RLJ", sector: "Real Estate" }, // RLJ Lodging Trust
  { ticker: "RMR", sector: "Real Estate" }, // RMR Group, Inc. (The)
  { ticker: "SAFE", sector: "Real Estate" }, // Safehold, Inc.
  { ticker: "SBRA", sector: "Real Estate" }, // Sabra Health Care REIT, Inc.
  { ticker: "SEG", sector: "Real Estate" }, // Seaport Entertainment Group, Inc.
  { ticker: "SHO", sector: "Real Estate" }, // Sunstone Hotel Investors, Inc.
  { ticker: "SITC", sector: "Real Estate" }, // SITE Centers Corp.
  { ticker: "SKT", sector: "Real Estate" }, // Tanger, Inc.
  { ticker: "SLG", sector: "Real Estate" }, // SL Green Realty Corp.
  { ticker: "SMA", sector: "Real Estate" }, // Smartstop Self Storage REIT, Inc.
  { ticker: "STRW", sector: "Real Estate" }, // Strawberry Fields REIT, Inc.
  { ticker: "SVC", sector: "Real Estate" }, // Service Properties Trust
  { ticker: "TCI", sector: "Real Estate" }, // Transcontinental Realty Investors, Inc.
  { ticker: "TRC", sector: "Real Estate" }, // Tejon Ranch Co.
  { ticker: "TRNO", sector: "Real Estate" }, // Terreno Realty Corp.
  { ticker: "UE", sector: "Real Estate" }, // Urban Edge Properties
  { ticker: "UHT", sector: "Real Estate" }, // Universal Health Realty Income Trust
  { ticker: "UMH", sector: "Real Estate" }, // UMH Properties, Inc.
  { ticker: "XHR", sector: "Real Estate" }, // Xenia Hotels & Resorts, Inc.
  { ticker: "XRN", sector: "Real Estate" }, // Chiron Real Estate, Inc.
  // ── Utilities ──
  { ticker: "AVA", sector: "Utilities" }, // Avista Corp.
  { ticker: "AWR", sector: "Utilities" }, // American States Water Co.
  { ticker: "CDZI", sector: "Utilities" }, // Cadiz, Inc.
  { ticker: "CPK", sector: "Utilities" }, // Chesapeake Utilities Corp.
  { ticker: "CWCO", sector: "Utilities" }, // Consolidated Water Co. Ltd.
  { ticker: "CWT", sector: "Utilities" }, // California Water Service Group (Yahoo: Watermark Utilities)
  { ticker: "GNE", sector: "Utilities" }, // Genie Energy Ltd.
  { ticker: "GWRS", sector: "Utilities" }, // Global Water Resources, Inc.
  { ticker: "HE", sector: "Utilities" }, // Hawaiian Electric Industries, Inc.
  { ticker: "HNRG", sector: "Utilities" }, // Hallador Energy Co.
  { ticker: "HTO", sector: "Utilities" }, // H2O America
  { ticker: "MGEE", sector: "Utilities" }, // MGE Energy, Inc.
  { ticker: "MNTK", sector: "Utilities" }, // Montauk Renewables, Inc.
  { ticker: "MSEX", sector: "Utilities" }, // Middlesex Water Co.
  { ticker: "NJR", sector: "Utilities" }, // New Jersey Resources Corp.
  { ticker: "NWN", sector: "Utilities" }, // Northwest Natural Holding Co.
  { ticker: "OGS", sector: "Utilities" }, // ONE Gas, Inc.
  { ticker: "ORA", sector: "Utilities" }, // Ormat Technologies, Inc.
  { ticker: "OTTR", sector: "Utilities" }, // Otter Tail Corp.
  { ticker: "PCYO", sector: "Utilities" }, // Pure Cycle Corp.
  { ticker: "POR", sector: "Utilities" }, // Portland General Electric Co.
  { ticker: "RGCO", sector: "Utilities" }, // RGC Resources, Inc.
  { ticker: "SR", sector: "Utilities" }, // Spire, Inc.
  { ticker: "SWX", sector: "Utilities" }, // Southwest Gas Holdings, Inc.
  { ticker: "TXNM", sector: "Utilities" }, // TXNM Energy, Inc.
  { ticker: "UTL", sector: "Utilities" }, // Unitil Corp.
  { ticker: "YORW", sector: "Utilities" }, // York Water Co. (The)
];
