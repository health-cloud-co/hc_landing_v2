/* English data for the home "proven technology" section on the en/ pages.
   Keep entries in sync with proof-data.js. type: 'patent' (registered) | 'pending' (application filed) | 'trademark' | 'copyright' | 'paper'.
   name is bold; the optional note is a small gray line under it. Long names and trademarks are split into name + note, so look up the official title by ref.
   Cards show up to a fixed height (--proof-h in site.css); the rest unfold under "Show more". Counts are computed from the list. */
window.HC_PROOF = {
  ip: [
    /* Order: papers, filed applications, registered patents, trademarks, copyrights; newest first within each group.
       10-2988646 (July 2026) is only in the company profile deck; 10-2958760 (April 2026) was confirmed on KIPRIS. */
    { type: 'paper', tag: 'Paper', name: 'Nailfold capillary image classification and performance analysis using ResNet50 with iterative label verification on a small dataset', note: 'KIIT Excellent Paper Award · Joint research with Kangwon National University', ref: '2026.11' },
    { type: 'pending', tag: 'Filed', name: 'Personalized wellness management system', note: 'Reproducible time-series analysis with integrated biological and lifestyle data', ref: '10-2025-0144100' },
    { type: 'pending', tag: 'Filed', name: 'AI-based skin diagnosis system', ref: '10-2024-0148919' },
    { type: 'patent', tag: 'Patent', name: 'Remote physical and cognitive training system for senior care', ref: '10-2988646' },
    { type: 'patent', tag: 'Patent', name: 'Management system for day and night care facilities', ref: '10-2958760' },
    { type: 'patent', tag: 'Patent', name: 'Instructor matching service system', note: 'Senior care customized programs', ref: '10-2854344' },
    { type: 'patent', tag: 'Patent', name: 'Home bathing service matching system', ref: '10-2834779' },
    { type: 'patent', tag: 'Patent', name: 'Mobile pet grooming matching system', ref: '10-2769583' },
    { type: 'patent', tag: 'Patent', name: 'Needs assessment and care service operation system', note: 'For long-term care recipients at senior care centers', ref: '10-2657197' },
    { type: 'patent', tag: 'Patent', name: 'Video-based program service system', note: 'Customized for senior care in long-term care institutions', ref: '10-2369182' },
    { type: 'trademark', tag: 'Trademark', name: 'Health Cloud logo', note: 'Class 9 · Smartphone application software and 12 more goods', ref: '40-1827373' },
    { type: 'trademark', tag: 'Trademark', name: 'Health Cloud logo', note: 'Class 38 · Internet and mobile internet platform access services and 7 more services', ref: '40-1827374' },
    { type: 'trademark', tag: 'Trademark', name: 'Health Cloud logo', note: 'Class 44 · Health care services and 7 more services', ref: '40-1827377' },
    { type: 'trademark', tag: 'Trademark', name: 'WellNow logo', note: 'Class 44 · Elderly nursing services and 12 more services', ref: '40-1883920' },
    { type: 'trademark', tag: 'Trademark', name: 'WellNow logo', note: 'Class 45 · Elderly care services and 3 more services', ref: '40-1883921' },
    { type: 'copyright', tag: 'Copyright', name: 'Bellus', note: 'Health Cloud · Skin/scalp/skin tone AI diagnosis and analysis app service', ref: 'C-2025-032370' },
    { type: 'copyright', tag: 'Copyright', name: 'Health Cloud scalp and hair AI analysis service', ref: 'C-2025-032246' },
    { type: 'copyright', tag: 'Copyright', name: 'Health Cloud generative AI image-based web prompt solution', ref: 'C-2024-019757' },
    { type: 'copyright', tag: 'Copyright', name: 'Physical, cognitive and leisure program solution', note: 'WellNow · Based on senior-care video content for long-term care institutions', ref: 'C-2021-031540' },
    { type: 'copyright', tag: 'Copyright', name: 'WellNow needs assessment and care solution', ref: 'C-2021-031539' },
    { type: 'copyright', tag: 'Copyright', name: 'AI scalp image analysis app', note: 'WellNow · Smartphone camera-based', ref: 'C-2021-031538' },
    { type: 'copyright', tag: 'Copyright', name: 'WellNow home nursing support solution', ref: 'C-2021-031537' }
  ],
  grants: [
    /* Projects won (currently 2023–2025), newest start date first. The home card label is just "Projects won", so adding a new year needs no label change. tag is the start year (the home card groups rows by it); ref is ministry (agency) · program · period · role.
       Agencies, programs and periods follow the Oct 2026 project status table; Lead / Participant (AI/SW) roles follow the 2025 project list spreadsheet. The four 2023–2024 rows carry no role because no document states one.
       The FPGA, K-Bio Health and CE rows come only from the 2025 project list spreadsheet (261030 v1.1), which gives no agency, program or month-level period; fill ref in the same format as the other rows and reorder by start date once known. */
    { type: 'grant', tag: '2025', name: 'Field validation of a diabetic foot home-care system using H-PPG and AI image analysis', ref: 'Gangwon Information & Culture Industry Promotion Agency · AI Medical Solution & Device Commercialization Validation Program · 2025.07–2027.12 · Participant (AI/SW)' },
    { type: 'grant', tag: '2025', name: 'Data processing for medication-based condition prediction and supplement recommendation', ref: 'Ministry of Science and ICT (Korea Data Agency) · Data Voucher Program · 2025.06–2025.11 · Lead' },
    { type: 'grant', tag: '2025', name: 'Development of a mobile AI nailfold capillaroscopy (NFC) analysis system', ref: 'Ministry of SMEs and Startups (KISED) · Startup-Centered University · 2025.05–2025.12 · Lead' },
    { type: 'grant', tag: '2025', name: 'Development of MobiliLite, a modular manual walking table with AI-based environment awareness and safety support', ref: 'Ministry of Health and Welfare (KHIDI) · Assistive Device Commercialization R&D Program · 2025.04–2028.12 · Participant (AI/SW)' },
    { type: 'grant', tag: '2025', name: 'Development of a precision skin-care solution using AI and sensor fusion', ref: 'Ministry of SMEs and Startups (TIPA) · Regional Innovation Leading Company R&D · 2025.04–2027.03 · Participant (AI/SW)' },
    { type: 'grant', tag: '2025', name: 'On-device FPGA AI system for scalp and hair measurement', ref: 'Ministry of Science and ICT · 2025 · Lead' },
    { type: 'grant', tag: '2025', name: 'K-Bio Health Regional Center Support Program', ref: 'Wonju Medical Industry Techno Valley · 2025 · Lead' },
    { type: 'grant', tag: '2025', name: 'CE certification technical support', ref: 'Korea Testing & Research Institute (KTR) · Regional Innovation Cluster Technical Support · 2025 · Lead' },
    { type: 'grant', tag: '2024', name: 'Field validation of a smart-signage cognitive rehabilitation coaching service', ref: 'Ministry of Science and ICT (Gangneung Science & Industry Promotion Agency) · Digital Innovation Global Growth R-Voucher · 2024.07–2024.11' },
    { type: 'grant', tag: '2024', name: 'Development of a multi-function home healthcare device with AI self-diagnosis', ref: 'Ministry of SMEs and Startups (TIPA) · Regional Specialty Project Legend 50+ · 2024.05–2024.12' },
    { type: 'grant', tag: '2023', name: 'Digital-pen screening and rehabilitation for mild cognitive impairment', ref: 'Ministry of SMEs and Startups (TIPA) · Startup Growth Technology Development (Stepping Stone) · 2023.10–2024.08' },
    { type: 'grant', tag: '2023', name: 'Building an AI training dataset of public speaking', ref: 'Ministry of Science and ICT (NIA) · AI Training Data Construction Program · 2023.06–2023.12' }
  ],
  allies: [
    /* Institutions, hospitals and companies only (no zones, certifications or program names). */
    { name: 'Hanyang University Hospital for Rheumatic Diseases', logo: '../assets/img/allies/hyumc-rheumatism.png' },
    { name: 'Wonju Medical Device Industry Promotion Agency (WMIT)', logo: '../assets/img/allies/wmit.png' },
    { name: 'Gangwon Center for Creative Economy & Innovation', logo: '../assets/img/allies/ccei-gangwon.png' },
    { name: 'Gangwon Industry-Academia Convergence Institute', logo: '../assets/img/allies/gwgic.png' },
    /* Partner companies (MOUs and joint business). */
    { name: 'Ziodia', logo: '../assets/img/allies/ziodia.png' },
    { name: 'GenieTech', logo: '../assets/img/allies/genie-tech.png' },
    { name: 'PSPLUS', logo: '../assets/img/allies/psplus.png' },
    { name: 'Miracle Healthcare', logo: '../assets/img/allies/miracle-healthcare.png' },
    { name: 'HMB', logo: '../assets/img/allies/hmb.png' },
    { name: 'FaceBloom', logo: '../assets/img/allies/facebloom.png' }
  ]
};
