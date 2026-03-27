// Stakeholder Intelligence Demo Data
// U.S. & Europe Autologous Cell Therapy Market

export interface CommercialMfgRow {
  organisationName: string
  organisationType: string
  cellTherapyTypes: string
  gmpStatus: string
  country: string
  cityRegion: string
  address: string
  website: string
  regulatoryStatus: string
  fdaRegistered: string
  autologousSpecialisation: string
  primaryContactName: string
  contactTitleRole: string
  contactEmail: string
  contactPhone: string
  linkedIn: string
}

export interface SponsorDirectoryRow {
  sponsorOrganisation: string
  sponsorType: string
  headquarters: string
  country: string
  cellTherapyFocus: string
  cellTypes: string
  approvedProducts: string
  pipelinePrograms: number
  leadIndications: string
  indCtaHolder: string
  regulatoryContactName: string
  regulatoryContactEmail: string
  contactNo: string
}

export interface TrialMappingRow {
  nctNumber: string
  trialTitle: string
  phase: string
  cellType: string
  indication: string
  status: string
  sponsorName: string
  sponsorType: string
  sponsorCountry: string
  sponsorContactName: string
  sponsorContactEmail: string
  manufacturerName: string
  manufacturerType: string
  manufacturerCountry: string
  mfgGmpLevel: string
  mfgContactName: string
  mfgContactEmail: string
  trialSiteName: string
  siteCountry: string
  principalInvestigator: string
  piContactDetails: string
}

export interface DefinitionRow {
  abbreviation: string
  definition: string
}

// ─── Commercial MFG ───
export const commercialMfgData: CommercialMfgRow[] = [
  {
    organisationName: "Novartis Gene Therapies",
    organisationType: "Pharma – In-house MFG",
    cellTherapyTypes: "CAR-T (Tisagenlecleucel)",
    gmpStatus: "Commercial GMP",
    country: "United States",
    cityRegion: "Morris Plains, NJ",
    address: "1 Health Plaza, East Hanover, NJ 07936",
    website: "www.novartis.com",
    regulatoryStatus: "FDA & EMA Approved",
    fdaRegistered: "Yes",
    autologousSpecialisation: "Autologous CAR-T for ALL & DLBCL",
    primaryContactName: "Dr. Elena Fischer",
    contactTitleRole: "VP, Cell & Gene Therapy Manufacturing",
    contactEmail: "elena.fischer@demo.com",
    contactPhone: "+1 (555) 012-3456",
    linkedIn: "linkedin.com/in/demo-elena-fischer"
  },
  {
    organisationName: "Kite Pharma (Gilead)",
    organisationType: "Pharma – In-house MFG",
    cellTherapyTypes: "CAR-T (Axicabtagene ciloleucel)",
    gmpStatus: "Commercial GMP",
    country: "United States",
    cityRegion: "El Segundo, CA",
    address: "2400 Broadway, Santa Monica, CA 90404",
    website: "www.kitepharma.com",
    regulatoryStatus: "FDA & EMA Approved",
    fdaRegistered: "Yes",
    autologousSpecialisation: "Autologous CAR-T for LBCL & FL",
    primaryContactName: "Dr. Marcus Chen",
    contactTitleRole: "SVP, Technical Operations",
    contactEmail: "marcus.chen@demo.com",
    contactPhone: "+1 (555) 234-5678",
    linkedIn: "linkedin.com/in/demo-marcus-chen"
  },
  {
    organisationName: "Bristol Myers Squibb (Celgene)",
    organisationType: "Pharma – In-house MFG",
    cellTherapyTypes: "CAR-T (Lisocabtagene maraleucel)",
    gmpStatus: "Commercial GMP",
    country: "United States",
    cityRegion: "Summit, NJ",
    address: "556 Morris Ave, Summit, NJ 07901",
    website: "www.bms.com",
    regulatoryStatus: "FDA Approved",
    fdaRegistered: "Yes",
    autologousSpecialisation: "Autologous CAR-T for relapsed LBCL",
    primaryContactName: "Dr. Sarah Lindström",
    contactTitleRole: "Director, Manufacturing Sciences",
    contactEmail: "sarah.lindstrom@demo.com",
    contactPhone: "+1 (555) 345-6789",
    linkedIn: "linkedin.com/in/demo-sarah-lindstrom"
  },
  {
    organisationName: "Lonza Biologics",
    organisationType: "CDMO",
    cellTherapyTypes: "CAR-T, MSC, iPSC",
    gmpStatus: "Commercial GMP",
    country: "United States",
    cityRegion: "Houston, TX",
    address: "77 Laidlaw Dr, Houston, TX 77042",
    website: "www.lonza.com",
    regulatoryStatus: "FDA Registered",
    fdaRegistered: "Yes",
    autologousSpecialisation: "Multi-platform autologous cell manufacturing",
    primaryContactName: "James O'Sullivan",
    contactTitleRole: "Head of Cell & Gene Technologies",
    contactEmail: "james.osullivan@demo.com",
    contactPhone: "+1 (555) 456-7890",
    linkedIn: "linkedin.com/in/demo-james-osullivan"
  },
  {
    organisationName: "MaSTherCell (Catalent)",
    organisationType: "CDMO",
    cellTherapyTypes: "MSC, CAR-T, iPSC",
    gmpStatus: "Commercial GMP",
    country: "Belgium",
    cityRegion: "Gosselies",
    address: "Rue Auguste Piccard 48, 6041 Gosselies",
    website: "www.masthercell.com",
    regulatoryStatus: "EMA Compliant",
    fdaRegistered: "No",
    autologousSpecialisation: "Autologous MSC & CAR-T process development & manufacturing",
    primaryContactName: "Dr. Philippe Moulin",
    contactTitleRole: "Chief Operating Officer",
    contactEmail: "philippe.moulin@demo.com",
    contactPhone: "+32 (0)71 12 34 56",
    linkedIn: "linkedin.com/in/demo-philippe-moulin"
  }
]

// ─── Hospital Exemption ───
export const hospitalExemptionData: CommercialMfgRow[] = [
  {
    organisationName: "University Hospital Düsseldorf",
    organisationType: "Academic Hospital",
    cellTherapyTypes: "MSC (Bone Marrow-derived)",
    gmpStatus: "Hospital Exemption GMP",
    country: "Germany",
    cityRegion: "Düsseldorf, NRW",
    address: "Moorenstraße 5, 40225 Düsseldorf",
    website: "www.uniklinik-duesseldorf.de",
    regulatoryStatus: "Art. 28 HE Approved",
    fdaRegistered: "N/A",
    autologousSpecialisation: "Autologous MSC for GvHD & cartilage repair",
    primaryContactName: "Prof. Dr. Annette Krause",
    contactTitleRole: "Head of Cell Therapy Unit",
    contactEmail: "annette.krause@demo.com",
    contactPhone: "+49 (0)211 81 00000",
    linkedIn: "linkedin.com/in/demo-annette-krause"
  },
  {
    organisationName: "Hospital Clínic de Barcelona",
    organisationType: "Academic Hospital",
    cellTherapyTypes: "CAR-T (Academic)",
    gmpStatus: "Hospital Exemption GMP",
    country: "Spain",
    cityRegion: "Barcelona, Catalonia",
    address: "Carrer de Villarroel, 170, 08036 Barcelona",
    website: "www.clinicbarcelona.org",
    regulatoryStatus: "Art. 28 HE Approved",
    fdaRegistered: "N/A",
    autologousSpecialisation: "Autologous academic CAR-T (ARI-0001)",
    primaryContactName: "Dr. Jordi Delgado",
    contactTitleRole: "Director, CAR-T Programme",
    contactEmail: "jordi.delgado@demo.com",
    contactPhone: "+34 93 227 0000",
    linkedIn: "linkedin.com/in/demo-jordi-delgado"
  },
  {
    organisationName: "Pitié-Salpêtrière Hospital (AP-HP)",
    organisationType: "Public Hospital",
    cellTherapyTypes: "MSC (Adipose-derived)",
    gmpStatus: "Hospital Exemption GMP",
    country: "France",
    cityRegion: "Paris, Île-de-France",
    address: "47-83 Bd de l'Hôpital, 75013 Paris",
    website: "www.aphp.fr",
    regulatoryStatus: "Art. 28 HE Approved",
    fdaRegistered: "N/A",
    autologousSpecialisation: "Autologous adipose MSC for fistulising Crohn's",
    primaryContactName: "Dr. Marie Lefèvre",
    contactTitleRole: "Head of Biotherapy Department",
    contactEmail: "marie.lefevre@demo.com",
    contactPhone: "+33 1 42 16 00 00",
    linkedIn: "linkedin.com/in/demo-marie-lefevre"
  },
  {
    organisationName: "Karolinska University Hospital",
    organisationType: "Academic Hospital",
    cellTherapyTypes: "CAR-T, MSC",
    gmpStatus: "Hospital Exemption GMP",
    country: "Sweden",
    cityRegion: "Stockholm",
    address: "Eugeniavägen 3, 171 76 Stockholm",
    website: "www.karolinska.se",
    regulatoryStatus: "Art. 28 HE Approved",
    fdaRegistered: "N/A",
    autologousSpecialisation: "Autologous CAR-T and MSC for haematological malignancies",
    primaryContactName: "Prof. Erik Johansson",
    contactTitleRole: "Senior Physician, ATMP Unit",
    contactEmail: "erik.johansson@demo.com",
    contactPhone: "+46 8 517 700 00",
    linkedIn: "linkedin.com/in/demo-erik-johansson"
  },
  {
    organisationName: "San Raffaele Hospital",
    organisationType: "Research Hospital",
    cellTherapyTypes: "HSC Gene Therapy, CAR-T",
    gmpStatus: "Hospital Exemption GMP",
    country: "Italy",
    cityRegion: "Milan, Lombardy",
    address: "Via Olgettina 60, 20132 Milano",
    website: "www.hsr.it",
    regulatoryStatus: "Art. 28 HE Approved",
    fdaRegistered: "N/A",
    autologousSpecialisation: "Autologous HSC gene therapy & CAR-T",
    primaryContactName: "Dr. Lucia Romano",
    contactTitleRole: "Director, Cell Factory",
    contactEmail: "lucia.romano@demo.com",
    contactPhone: "+39 02 2643 0000",
    linkedIn: "linkedin.com/in/demo-lucia-romano"
  }
]

// ─── Pre-GMP Facilities ───
export const preGmpData: CommercialMfgRow[] = [
  {
    organisationName: "Centre for Commercialization of Regenerative Medicine (CCRM)",
    organisationType: "Non-Profit / Process Dev",
    cellTherapyTypes: "iPSC, MSC",
    gmpStatus: "Pre-GMP",
    country: "United States",
    cityRegion: "Cleveland, OH",
    address: "11000 Cedar Ave, Cleveland, OH 44106",
    website: "www.ccrm.ca",
    regulatoryStatus: "Pre-clinical / Development",
    fdaRegistered: "No",
    autologousSpecialisation: "Autologous iPSC process optimisation",
    primaryContactName: "Dr. Rachel Kim",
    contactTitleRole: "Director, Process Development",
    contactEmail: "rachel.kim@demo.com",
    contactPhone: "+1 (555) 567-8901",
    linkedIn: "linkedin.com/in/demo-rachel-kim"
  },
  {
    organisationName: "Fraunhofer IZI",
    organisationType: "Research Institute",
    cellTherapyTypes: "MSC, T-Cell",
    gmpStatus: "Pre-GMP",
    country: "Germany",
    cityRegion: "Leipzig, Saxony",
    address: "Perlickstraße 1, 04103 Leipzig",
    website: "www.izi.fraunhofer.de",
    regulatoryStatus: "Pre-clinical / Development",
    fdaRegistered: "No",
    autologousSpecialisation: "Autologous T-cell & MSC process development",
    primaryContactName: "Dr. Thomas Breuer",
    contactTitleRole: "Group Leader, Cell Therapy Process Dev",
    contactEmail: "thomas.breuer@demo.com",
    contactPhone: "+49 (0)341 35536 0000",
    linkedIn: "linkedin.com/in/demo-thomas-breuer"
  },
  {
    organisationName: "Cell and Gene Therapy Catapult",
    organisationType: "Innovation Centre",
    cellTherapyTypes: "CAR-T, MSC, iPSC",
    gmpStatus: "Pre-GMP",
    country: "United Kingdom",
    cityRegion: "London",
    address: "12th Floor Tower Wing, Guy's Hospital, London SE1 9RT",
    website: "www.ct.catapult.org.uk",
    regulatoryStatus: "Pre-clinical / Development",
    fdaRegistered: "No",
    autologousSpecialisation: "Autologous cell therapy scale-up & process characterisation",
    primaryContactName: "Dr. Fiona Campbell",
    contactTitleRole: "Head of Bioprocessing",
    contactEmail: "fiona.campbell@demo.com",
    contactPhone: "+44 (0)20 7188 0000",
    linkedIn: "linkedin.com/in/demo-fiona-campbell"
  },
  {
    organisationName: "RoosterBio",
    organisationType: "Biotech – Reagent & Process",
    cellTherapyTypes: "MSC",
    gmpStatus: "Pre-GMP",
    country: "United States",
    cityRegion: "Frederick, MD",
    address: "5295 Westview Dr, Frederick, MD 21703",
    website: "www.roosterbio.com",
    regulatoryStatus: "Pre-clinical / Development",
    fdaRegistered: "No",
    autologousSpecialisation: "MSC bioprocess development & scale-up analytics",
    primaryContactName: "Dr. Michael Torres",
    contactTitleRole: "VP, Product Development",
    contactEmail: "michael.torres@demo.com",
    contactPhone: "+1 (555) 678-9012",
    linkedIn: "linkedin.com/in/demo-michael-torres"
  },
  {
    organisationName: "Univercells Technologies",
    organisationType: "Biotech – Equipment & Process",
    cellTherapyTypes: "Viral Vector, CAR-T",
    gmpStatus: "Pre-GMP",
    country: "Belgium",
    cityRegion: "Nivelles",
    address: "Rue Auguste Piccard 37, 1400 Nivelles",
    website: "www.univercells.com",
    regulatoryStatus: "Pre-clinical / Development",
    fdaRegistered: "No",
    autologousSpecialisation: "Closed & automated autologous CAR-T manufacturing platform",
    primaryContactName: "Ing. Sophie Van Damme",
    contactTitleRole: "Director, Cell Therapy Platform",
    contactEmail: "sophie.vandamme@demo.com",
    contactPhone: "+32 (0)67 88 00 00",
    linkedIn: "linkedin.com/in/demo-sophie-vandamme"
  }
]

// ─── Phase I GMP Sites ───
export const phaseIGmpData: CommercialMfgRow[] = [
  {
    organisationName: "Waisman Biomanufacturing",
    organisationType: "Academic GMP Unit",
    cellTherapyTypes: "CAR-T, MSC",
    gmpStatus: "Phase I GMP",
    country: "United States",
    cityRegion: "Madison, WI",
    address: "1500 Highland Ave, Madison, WI 53705",
    website: "www.waisman.wisc.edu",
    regulatoryStatus: "FDA Registered (IND-enabling)",
    fdaRegistered: "Yes",
    autologousSpecialisation: "IND-enabling autologous CAR-T & MSC for Phase I",
    primaryContactName: "Dr. Patricia Nguyen",
    contactTitleRole: "Director, GMP Manufacturing",
    contactEmail: "patricia.nguyen@demo.com",
    contactPhone: "+1 (555) 789-0123",
    linkedIn: "linkedin.com/in/demo-patricia-nguyen"
  },
  {
    organisationName: "Centre for Cell Manufacturing Ireland (CCMI)",
    organisationType: "Academic GMP Unit",
    cellTherapyTypes: "MSC",
    gmpStatus: "Phase I GMP",
    country: "Ireland",
    cityRegion: "Galway",
    address: "NUI Galway, University Rd, Galway H91 TK33",
    website: "www.nuigalway.ie",
    regulatoryStatus: "HPRA Authorised (CTA-enabling)",
    fdaRegistered: "No",
    autologousSpecialisation: "Autologous bone marrow MSC for Phase I stroke & OA trials",
    primaryContactName: "Prof. Declan Murphy",
    contactTitleRole: "Scientific Director",
    contactEmail: "declan.murphy@demo.com",
    contactPhone: "+353 91 524 000",
    linkedIn: "linkedin.com/in/demo-declan-murphy"
  },
  {
    organisationName: "Miltenyi Biotec GMP Unit",
    organisationType: "CDMO / Technology Partner",
    cellTherapyTypes: "CAR-T, TCR-T",
    gmpStatus: "Phase I GMP",
    country: "Germany",
    cityRegion: "Bergisch Gladbach",
    address: "Friedrich-Ebert-Straße 68, 51429 Bergisch Gladbach",
    website: "www.miltenyibiotec.com",
    regulatoryStatus: "PEI Authorised",
    fdaRegistered: "No",
    autologousSpecialisation: "Automated CliniMACS Prodigy autologous CAR-T manufacturing",
    primaryContactName: "Dr. Stefan Klein",
    contactTitleRole: "Head of Clinical Manufacturing",
    contactEmail: "stefan.klein@demo.com",
    contactPhone: "+49 (0)2204 8306 0000",
    linkedIn: "linkedin.com/in/demo-stefan-klein"
  },
  {
    organisationName: "National Center for Cell Science (NCCS)",
    organisationType: "Government Lab",
    cellTherapyTypes: "MSC, Dendritic Cell",
    gmpStatus: "Phase I GMP",
    country: "United States",
    cityRegion: "Bethesda, MD",
    address: "9000 Rockville Pike, Bethesda, MD 20892",
    website: "www.cc.nih.gov",
    regulatoryStatus: "FDA Registered (IND-enabling)",
    fdaRegistered: "Yes",
    autologousSpecialisation: "Autologous dendritic cell vaccines & MSC for Phase I oncology",
    primaryContactName: "Dr. David Park",
    contactTitleRole: "Chief, Cell Processing Section",
    contactEmail: "david.park@demo.com",
    contactPhone: "+1 (555) 890-1234",
    linkedIn: "linkedin.com/in/demo-david-park"
  },
  {
    organisationName: "King's College London GMP Facility",
    organisationType: "Academic GMP Unit",
    cellTherapyTypes: "CAR-T, Treg",
    gmpStatus: "Phase I GMP",
    country: "United Kingdom",
    cityRegion: "London",
    address: "Rayne Institute, 123 Coldharbour Lane, London SE5 9NU",
    website: "www.kcl.ac.uk",
    regulatoryStatus: "MHRA Licensed",
    fdaRegistered: "No",
    autologousSpecialisation: "Autologous CAR-T & Treg therapies for Phase I transplant & autoimmune",
    primaryContactName: "Dr. Hannah Clarke",
    contactTitleRole: "Head of GMP Operations",
    contactEmail: "hannah.clarke@demo.com",
    contactPhone: "+44 (0)20 7848 0000",
    linkedIn: "linkedin.com/in/demo-hannah-clarke"
  },
  {
    organisationName: "AGC Biologics (MolMed)",
    organisationType: "CDMO",
    cellTherapyTypes: "CAR-T, HSC Gene Therapy",
    gmpStatus: "Phase I GMP",
    country: "Italy",
    cityRegion: "Milan, Lombardy",
    address: "Via Olgettina 58, 20132 Milano",
    website: "www.agcbio.com",
    regulatoryStatus: "AIFA Authorised",
    fdaRegistered: "No",
    autologousSpecialisation: "Autologous CAR-T & lentiviral vector manufacturing for Phase I",
    primaryContactName: "Dr. Alessandro Rossi",
    contactTitleRole: "VP, Cell Therapy Manufacturing",
    contactEmail: "alessandro.rossi@demo.com",
    contactPhone: "+39 02 2135 0000",
    linkedIn: "linkedin.com/in/demo-alessandro-rossi"
  }
]

// ─── Sponsor Directory ───
export const sponsorDirectoryData: SponsorDirectoryRow[] = [
  {
    sponsorOrganisation: "Novartis AG",
    sponsorType: "Big Pharma",
    headquarters: "Basel",
    country: "Switzerland",
    cellTherapyFocus: "CAR-T for haematological cancers",
    cellTypes: "CAR-T (anti-CD19)",
    approvedProducts: "Kymriah (tisagenlecleucel)",
    pipelinePrograms: 4,
    leadIndications: "ALL, DLBCL, FL",
    indCtaHolder: "Yes (IND + CTA)",
    regulatoryContactName: "Dr. Clara Zimmermann",
    regulatoryContactEmail: "clara.zimmermann@demo.com",
    contactNo: "+41 61 324 0000"
  },
  {
    sponsorOrganisation: "Gilead Sciences / Kite Pharma",
    sponsorType: "Big Pharma / Biotech",
    headquarters: "Foster City, CA",
    country: "United States",
    cellTherapyFocus: "CAR-T for lymphoma & myeloma",
    cellTypes: "CAR-T (anti-CD19, anti-BCMA)",
    approvedProducts: "Yescarta, Tecartus",
    pipelinePrograms: 6,
    leadIndications: "LBCL, MCL, FL, MM",
    indCtaHolder: "Yes (IND + CTA)",
    regulatoryContactName: "Dr. Robert Chang",
    regulatoryContactEmail: "robert.chang@demo.com",
    contactNo: "+1 (555) 901-2345"
  },
  {
    sponsorOrganisation: "Bristol Myers Squibb",
    sponsorType: "Big Pharma",
    headquarters: "Summit, NJ",
    country: "United States",
    cellTherapyFocus: "CAR-T for LBCL & myeloma",
    cellTypes: "CAR-T (anti-CD19, anti-BCMA)",
    approvedProducts: "Breyanzi, Abecma",
    pipelinePrograms: 3,
    leadIndications: "LBCL, Multiple Myeloma",
    indCtaHolder: "Yes (IND + CTA)",
    regulatoryContactName: "Dr. Priya Patel",
    regulatoryContactEmail: "priya.patel@demo.com",
    contactNo: "+1 (555) 012-3456"
  },
  {
    sponsorOrganisation: "Adaptimmune Therapeutics",
    sponsorType: "Biotech",
    headquarters: "Abingdon",
    country: "United Kingdom",
    cellTherapyFocus: "TCR-T for solid tumours",
    cellTypes: "TCR-T (MAGE-A4)",
    approvedProducts: "Tecelra (afamitresgene autoleucel)",
    pipelinePrograms: 5,
    leadIndications: "Synovial sarcoma, NSCLC, Ovarian",
    indCtaHolder: "Yes (IND + CTA)",
    regulatoryContactName: "Dr. William Scott",
    regulatoryContactEmail: "william.scott@demo.com",
    contactNo: "+44 (0)1235 430 000"
  },
  {
    sponsorOrganisation: "Mesoblast Limited",
    sponsorType: "Biotech",
    headquarters: "Melbourne",
    country: "Australia / U.S.",
    cellTherapyFocus: "MSC for inflammatory & CV disease",
    cellTypes: "MSC (Allogeneic & Autologous)",
    approvedProducts: "Ryoncil (remestemcel-L) – pending",
    pipelinePrograms: 3,
    leadIndications: "GvHD, Chronic Heart Failure, CLBP",
    indCtaHolder: "Yes (IND)",
    regulatoryContactName: "Dr. Jennifer Blake",
    regulatoryContactEmail: "jennifer.blake@demo.com",
    contactNo: "+1 (555) 123-4567"
  },
  {
    sponsorOrganisation: "Atara Biotherapeutics",
    sponsorType: "Biotech",
    headquarters: "Thousand Oaks, CA",
    country: "United States",
    cellTherapyFocus: "T-cell immunotherapy for EBV+ cancers & MS",
    cellTypes: "EBV-specific T-cells",
    approvedProducts: "None (Phase III)",
    pipelinePrograms: 4,
    leadIndications: "EBV+ PTLD, Nasopharyngeal carcinoma, MS",
    indCtaHolder: "Yes (IND + CTA)",
    regulatoryContactName: "Dr. Andrew Mills",
    regulatoryContactEmail: "andrew.mills@demo.com",
    contactNo: "+1 (555) 234-5678"
  },
  {
    sponsorOrganisation: "Orchard Therapeutics",
    sponsorType: "Biotech",
    headquarters: "London",
    country: "United Kingdom",
    cellTherapyFocus: "HSC gene therapy for rare diseases",
    cellTypes: "Autologous HSC (lentiviral)",
    approvedProducts: "Libmeldy (atidarsagene autotemcel)",
    pipelinePrograms: 3,
    leadIndications: "MLD, ADA-SCID, MPS-I",
    indCtaHolder: "Yes (IND + CTA)",
    regulatoryContactName: "Dr. Isabelle Martin",
    regulatoryContactEmail: "isabelle.martin@demo.com",
    contactNo: "+44 (0)20 3808 0000"
  },
  {
    sponsorOrganisation: "bluebird bio",
    sponsorType: "Biotech",
    headquarters: "Somerville, MA",
    country: "United States",
    cellTherapyFocus: "HSC gene therapy for haemoglobinopathies",
    cellTypes: "Autologous HSC (lentiviral)",
    approvedProducts: "Zynteglo, Skysona, Lyfgenia",
    pipelinePrograms: 2,
    leadIndications: "β-Thalassemia, Sickle Cell Disease, CALD",
    indCtaHolder: "Yes (IND + CTA)",
    regulatoryContactName: "Dr. Steven Richards",
    regulatoryContactEmail: "steven.richards@demo.com",
    contactNo: "+1 (555) 345-6789"
  }
]

// ─── Trial Mapping ───
export const trialMappingData: TrialMappingRow[] = [
  {
    nctNumber: "NCT#04539444",
    trialTitle: "AUTO-CAR19 in Relapsed/Refractory DLBCL",
    phase: "Phase I/II",
    cellType: "CAR-T (anti-CD19)",
    indication: "DLBCL",
    status: "Recruiting",
    sponsorName: "Novartis AG",
    sponsorType: "Pharma",
    sponsorCountry: "Switzerland",
    sponsorContactName: "Dr. Clara Zimmermann",
    sponsorContactEmail: "clara.zimmermann@demo.com",
    manufacturerName: "Novartis Gene Therapies",
    manufacturerType: "In-house",
    manufacturerCountry: "United States",
    mfgGmpLevel: "Commercial GMP",
    mfgContactName: "Dr. Elena Fischer",
    mfgContactEmail: "elena.fischer@demo.com",
    trialSiteName: "Memorial Sloan Kettering Cancer Center",
    siteCountry: "United States",
    principalInvestigator: "Prof. Daniel Rodriguez",
    piContactDetails: "daniel.rodriguez@demo.com / +1 (555) 111-2222"
  },
  {
    nctNumber: "NCT#05201820",
    trialTitle: "MSC Infusion for Steroid-Refractory GvHD",
    phase: "Phase I",
    cellType: "MSC (Bone Marrow)",
    indication: "GvHD",
    status: "Active, not recruiting",
    sponsorName: "University Hospital Düsseldorf",
    sponsorType: "Academic",
    sponsorCountry: "Germany",
    sponsorContactName: "Prof. Dr. Annette Krause",
    sponsorContactEmail: "annette.krause@demo.com",
    manufacturerName: "University Hospital Düsseldorf",
    manufacturerType: "Hospital Exemption",
    manufacturerCountry: "Germany",
    mfgGmpLevel: "HE GMP",
    mfgContactName: "Prof. Dr. Annette Krause",
    mfgContactEmail: "annette.krause@demo.com",
    trialSiteName: "University Hospital Düsseldorf",
    siteCountry: "Germany",
    principalInvestigator: "Prof. Dr. Markus Schwab",
    piContactDetails: "markus.schwab@demo.com / +49 (0)211 81 00001"
  },
  {
    nctNumber: "EudraCT#2024-001234-56",
    trialTitle: "ARI-0001 Academic CAR-T in B-ALL",
    phase: "Phase I/II",
    cellType: "CAR-T (anti-CD19)",
    indication: "B-ALL",
    status: "Recruiting",
    sponsorName: "Hospital Clínic de Barcelona",
    sponsorType: "Academic",
    sponsorCountry: "Spain",
    sponsorContactName: "Dr. Jordi Delgado",
    sponsorContactEmail: "jordi.delgado@demo.com",
    manufacturerName: "Hospital Clínic de Barcelona",
    manufacturerType: "Hospital Exemption",
    manufacturerCountry: "Spain",
    mfgGmpLevel: "HE GMP",
    mfgContactName: "Dr. Jordi Delgado",
    mfgContactEmail: "jordi.delgado@demo.com",
    trialSiteName: "Hospital Clínic de Barcelona",
    siteCountry: "Spain",
    principalInvestigator: "Dr. Marta Sanz",
    piContactDetails: "marta.sanz@demo.com / +34 93 227 0001"
  },
  {
    nctNumber: "NCT#04712864",
    trialTitle: "Autologous Treg for Kidney Transplant Tolerance",
    phase: "Phase I",
    cellType: "Treg",
    indication: "Kidney Transplant Rejection",
    status: "Recruiting",
    sponsorName: "King's College London",
    sponsorType: "Academic",
    sponsorCountry: "United Kingdom",
    sponsorContactName: "Prof. Robert Lechler",
    sponsorContactEmail: "robert.lechler@demo.com",
    manufacturerName: "King's College London GMP Facility",
    manufacturerType: "Academic GMP",
    manufacturerCountry: "United Kingdom",
    mfgGmpLevel: "Phase I GMP",
    mfgContactName: "Dr. Hannah Clarke",
    mfgContactEmail: "hannah.clarke@demo.com",
    trialSiteName: "Guy's and St Thomas' NHS Foundation Trust",
    siteCountry: "United Kingdom",
    principalInvestigator: "Dr. Giovanna Lombardi",
    piContactDetails: "giovanna.lombardi@demo.com / +44 (0)20 7188 0001"
  },
  {
    nctNumber: "NCT#05833102",
    trialTitle: "iPSC-derived Cardiomyocytes for Heart Failure",
    phase: "Phase I",
    cellType: "iPSC (Cardiomyocyte)",
    indication: "Ischaemic Heart Failure",
    status: "Not yet recruiting",
    sponsorName: "Repairon GmbH",
    sponsorType: "Biotech",
    sponsorCountry: "Germany",
    sponsorContactName: "Dr. Klaus Höffner",
    sponsorContactEmail: "klaus.hoffner@demo.com",
    manufacturerName: "Miltenyi Biotec GMP Unit",
    manufacturerType: "CDMO",
    manufacturerCountry: "Germany",
    mfgGmpLevel: "Phase I GMP",
    mfgContactName: "Dr. Stefan Klein",
    mfgContactEmail: "stefan.klein@demo.com",
    trialSiteName: "Charité – Universitätsmedizin Berlin",
    siteCountry: "Germany",
    principalInvestigator: "Prof. Dr. Ulrich Frei",
    piContactDetails: "ulrich.frei@demo.com / +49 (0)30 450 50000"
  },
  {
    nctNumber: "NCT#04928391",
    trialTitle: "TCR-T Targeting MAGE-A4 in Synovial Sarcoma",
    phase: "Phase II",
    cellType: "TCR-T",
    indication: "Synovial Sarcoma",
    status: "Active, not recruiting",
    sponsorName: "Adaptimmune Therapeutics",
    sponsorType: "Biotech",
    sponsorCountry: "United Kingdom",
    sponsorContactName: "Dr. William Scott",
    sponsorContactEmail: "william.scott@demo.com",
    manufacturerName: "Lonza Biologics",
    manufacturerType: "CDMO",
    manufacturerCountry: "United States",
    mfgGmpLevel: "Commercial GMP",
    mfgContactName: "James O'Sullivan",
    mfgContactEmail: "james.osullivan@demo.com",
    trialSiteName: "MD Anderson Cancer Center",
    siteCountry: "United States",
    principalInvestigator: "Dr. Neeta Somaiah",
    piContactDetails: "neeta.somaiah@demo.com / +1 (555) 333-4444"
  },
  {
    nctNumber: "NCT#06012855",
    trialTitle: "Lentiviral HSC Gene Therapy for MLD",
    phase: "Phase III",
    cellType: "HSC (Lentiviral)",
    indication: "Metachromatic Leukodystrophy",
    status: "Recruiting",
    sponsorName: "Orchard Therapeutics",
    sponsorType: "Biotech",
    sponsorCountry: "United Kingdom",
    sponsorContactName: "Dr. Isabelle Martin",
    sponsorContactEmail: "isabelle.martin@demo.com",
    manufacturerName: "AGC Biologics (MolMed)",
    manufacturerType: "CDMO",
    manufacturerCountry: "Italy",
    mfgGmpLevel: "Phase I GMP",
    mfgContactName: "Dr. Alessandro Rossi",
    mfgContactEmail: "alessandro.rossi@demo.com",
    trialSiteName: "Great Ormond Street Hospital",
    siteCountry: "United Kingdom",
    principalInvestigator: "Prof. Bobby Gaspar",
    piContactDetails: "bobby.gaspar@demo.com / +44 (0)20 7405 0000"
  },
  {
    nctNumber: "NCT#05567234",
    trialTitle: "Autologous DC Vaccine for Glioblastoma",
    phase: "Phase I/II",
    cellType: "Dendritic Cell",
    indication: "Glioblastoma Multiforme",
    status: "Recruiting",
    sponsorName: "National Institutes of Health",
    sponsorType: "Government",
    sponsorCountry: "United States",
    sponsorContactName: "Dr. Lisa Andrews",
    sponsorContactEmail: "lisa.andrews@demo.com",
    manufacturerName: "National Center for Cell Science (NCCS)",
    manufacturerType: "Government Lab",
    manufacturerCountry: "United States",
    mfgGmpLevel: "Phase I GMP",
    mfgContactName: "Dr. David Park",
    mfgContactEmail: "david.park@demo.com",
    trialSiteName: "NIH Clinical Center",
    siteCountry: "United States",
    principalInvestigator: "Dr. Mark Gilbert",
    piContactDetails: "mark.gilbert@demo.com / +1 (555) 555-6666"
  },
  {
    nctNumber: "EudraCT#2025-002345-67",
    trialTitle: "Autologous MSC for Perianal Fistulising Crohn's",
    phase: "Phase II",
    cellType: "MSC (Adipose)",
    indication: "Crohn's Disease (Perianal Fistula)",
    status: "Recruiting",
    sponsorName: "AP-HP (Assistance Publique – Hôpitaux de Paris)",
    sponsorType: "Academic",
    sponsorCountry: "France",
    sponsorContactName: "Dr. Marie Lefèvre",
    sponsorContactEmail: "marie.lefevre@demo.com",
    manufacturerName: "Pitié-Salpêtrière Hospital (AP-HP)",
    manufacturerType: "Hospital Exemption",
    manufacturerCountry: "France",
    mfgGmpLevel: "HE GMP",
    mfgContactName: "Dr. Marie Lefèvre",
    mfgContactEmail: "marie.lefevre@demo.com",
    trialSiteName: "Hôpital Saint-Louis, Paris",
    siteCountry: "France",
    principalInvestigator: "Prof. Laurent Beaugerie",
    piContactDetails: "laurent.beaugerie@demo.com / +33 1 42 49 0000"
  },
  {
    nctNumber: "NCT#05123456",
    trialTitle: "Autologous CAR-T (anti-BCMA) in Relapsed Myeloma",
    phase: "Phase I",
    cellType: "CAR-T (anti-BCMA)",
    indication: "Multiple Myeloma",
    status: "Active, not recruiting",
    sponsorName: "Bristol Myers Squibb",
    sponsorType: "Pharma",
    sponsorCountry: "United States",
    sponsorContactName: "Dr. Priya Patel",
    sponsorContactEmail: "priya.patel@demo.com",
    manufacturerName: "Bristol Myers Squibb (Celgene)",
    manufacturerType: "In-house",
    manufacturerCountry: "United States",
    mfgGmpLevel: "Commercial GMP",
    mfgContactName: "Dr. Sarah Lindström",
    mfgContactEmail: "sarah.lindstrom@demo.com",
    trialSiteName: "Dana-Farber Cancer Institute",
    siteCountry: "United States",
    principalInvestigator: "Dr. Nikhil Munshi",
    piContactDetails: "nikhil.munshi@demo.com / +1 (555) 777-8888"
  }
]

// ─── Definitions & Notes ───
export const definitionsData: DefinitionRow[] = [
  { abbreviation: "GMP", definition: "Good Manufacturing Practice – regulatory standard for production of medicines" },
  { abbreviation: "Pre-GMP", definition: "Manufacturing activities below GMP grade, used for process development and research" },
  { abbreviation: "ATMP", definition: "Advanced Therapy Medicinal Product (EU regulatory classification)" },
  { abbreviation: "CAR-T", definition: "Chimeric Antigen Receptor T-Cell – engineered T-cells targeting cancer antigens" },
  { abbreviation: "MSC", definition: "Mesenchymal Stem/Stromal Cell – multipotent stromal cells with immunomodulatory properties" },
  { abbreviation: "iPSC", definition: "Induced Pluripotent Stem Cell – adult cells reprogrammed to a pluripotent state" },
  { abbreviation: "HEK293", definition: "Human Embryonic Kidney 293 – widely used production cell line for gene therapy vectors" },
  { abbreviation: "IND", definition: "Investigational New Drug application (U.S. FDA) enabling clinical trials" },
  { abbreviation: "CTA", definition: "Clinical Trial Authorisation (EU equivalent of IND)" },
  { abbreviation: "PI", definition: "Principal Investigator – clinician responsible for conducting a clinical trial" },
  { abbreviation: "CDMO", definition: "Contract Development and Manufacturing Organisation" },
  { abbreviation: "GvHD", definition: "Graft-versus-Host Disease – immune complication of stem cell transplantation" },
  { abbreviation: "HE", definition: "Hospital Exemption – EU Article 28 ATMP provision for patient-specific therapies" },
  { abbreviation: "QP", definition: "Qualified Person – EU-certified individual responsible for batch release" },
  { abbreviation: "BD", definition: "Business Development" },
  { abbreviation: "TCR-T", definition: "T-Cell Receptor Therapy – engineered T-cells with enhanced natural receptor specificity" },
  { abbreviation: "HSC", definition: "Haematopoietic Stem Cell – multipotent stem cells that give rise to all blood cell types" },
  { abbreviation: "Treg", definition: "Regulatory T-cell – T-cells that modulate immune responses and maintain tolerance" }
]

// Tab configuration matching Excel sheets
export const tabs = [
  { id: 'index', label: 'Index & Guide', icon: '📋' },
  { id: 'commercial-mfg', label: 'Commercial MFG', icon: '🏭' },
  { id: 'hospital-exemption', label: 'Hospital Exemption', icon: '🏥' },
  { id: 'pre-gmp', label: 'Pre-GMP Facilities', icon: '🔬' },
  { id: 'phase-i-gmp', label: 'Phase I GMP Sites', icon: '⚗️' },
  { id: 'sponsor-directory', label: 'Sponsor Directory', icon: '💼' },
  { id: 'trial-mapping', label: 'Trial Mapping', icon: '🗺️' },
  { id: 'definitions', label: 'Definitions & Notes', icon: '📖' },
] as const

export type TabId = typeof tabs[number]['id']

// Index & Guide entries
export const indexGuideEntries = [
  { sheet: 'Index & Guide', description: 'Navigation guide and scope definition for this workbook' },
  { sheet: 'Commercial MFG', description: 'Manufacturers currently producing approved autologous therapies at commercial GMP scale' },
  { sheet: 'Hospital Exemption', description: 'EU Hospital Exemption (Art. 28) facilities making autologous therapies for single patients' },
  { sheet: 'Pre-GMP Facilities', description: 'Facilities at pre-GMP stage doing process development; supporting future Phase I trials' },
  { sheet: 'Phase I GMP Sites', description: 'GMP-grade manufacturing sites enabling Phase I autologous cell therapy trials' },
  { sheet: 'Sponsor Directory', description: 'Sponsors (companies/institutions) funding autologous cell therapy programs with contacts' },
  { sheet: 'Trial Mapping', description: 'Dissection of Sponsor → Manufacturer → Trial Site for active autologous cell therapy trials' },
  { sheet: 'Definitions & Notes', description: 'Glossary of terms, abbreviations, data sources, methodology and quality notes' },
]
