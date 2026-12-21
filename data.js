// Examoo data. Last checked: 21 Dec 2026.
// status: open | upcoming | closed | check
// fy (final-year B.Tech eligible?): yes | conditional | no | unclear
// dates: { d: 'YYYY-MM-DD', t: 'label', tentative?: true }
// Every entry was gathered from web sources that often disagree.
// Always confirm on the official link before applying.

const AS_ON = '21 Dec 2026';

const EXAMS = [
  {
    id: 'cds1-2027', name: 'CDS I 2027', org: 'UPSC', cat: 'Defence', status: 'open', fy: 'conditional',
    eligibility: 'Graduate (B.E./B.Tech for IMA, INA, AFA and OTA). Final-year students may apply provisionally and must show proof of passing by the deadline in the notice.',
    dates: [
      { d: '2026-12-02', t: 'Notification released' },
      { d: '2026-12-22', t: 'Online application closes (6:00 PM)' },
      { d: '2027-04-11', t: 'Written exam', tentative: true },
    ],
    link: 'https://upsconline.nic.in', note: '451 vacancies. Last date is tomorrow, so apply today.'
  },
  {
    id: 'afcat-2027', name: 'AFCAT 01/2027', org: 'Indian Air Force', cat: 'Defence', status: 'closed', fy: 'yes',
    eligibility: 'B.E./B.Tech for Ground Duty (Technical). Final-year students can apply if they have no present backlog and submit the final result by 30 Nov 2027.',
    dates: [
      { d: '2026-12-18', t: 'Last date to apply (extended, per sources)' },
      { d: '2027-01-31', t: 'Exam date' },
    ],
    link: 'https://careerindianairforce.cdac.in', note: 'Applications reported closed. Check the official site for any reopening.'
  },
  {
    id: 'upsc-cse-2027', name: 'UPSC Civil Services (IAS/IPS) 2027', org: 'UPSC', cat: 'Civil services', status: 'upcoming', fy: 'conditional',
    eligibility: 'Graduate in any discipline. Final-year students can take Prelims, but the degree must be complete before Mains.',
    dates: [
      { d: '2027-01-13', t: 'Notification expected', tentative: true },
      { d: '2027-02-02', t: 'Application closes (expected)', tentative: true },
      { d: '2027-05-23', t: 'Prelims', tentative: true },
    ],
    link: 'https://upsc.gov.in', note: 'Age 21 to 32 as on 1 Aug 2027. Notification not released yet.'
  },
  {
    id: 'ese-ies-2027', name: 'ESE / IES 2027 (Engineering Services)', org: 'UPSC', cat: 'Civil services', status: 'closed', fy: 'conditional',
    eligibility: 'B.E./B.Tech in Civil, Mechanical, Electrical or E&T. Final-year students can apply provisionally and must prove the degree by the UPSC deadline.',
    dates: [
      { d: '2026-09-16', t: 'Notification released' },
      { d: '2026-10-06', t: 'Application closed' },
      { d: '2027-01-31', t: 'Prelims' },
      { d: '2027-06-18', t: 'Mains', tentative: true },
    ],
    link: 'https://upsc.gov.in', note: 'Good to know for future cycles. Dates come from one aggregator and need checking.'
  },
  {
    id: 'gate-2027', name: 'GATE 2027', org: 'IIT Madras (on behalf of MoE)', cat: 'Research & PSU', status: 'check', fy: 'yes',
    eligibility: 'B.E./B.Tech, final-year students included. Score is valid for PSU hiring, M.Tech and PhD admissions.',
    dates: [
      { d: '2027-02-06', t: 'Exam (Feb 6, 7, 13, 14, 20, 21)' },
      { d: '2027-03-19', t: 'Result (expected)', tentative: true },
    ],
    link: 'https://gate2027.iitm.ac.in', note: 'Sources disagree on registration status. Some say it is closed (late Oct to Nov 2026). Confirm on the official site.'
  },
  {
    id: 'psu-gate', name: 'PSU recruitment through GATE 2027', org: 'NTPC, GAIL, Powergrid and others', cat: 'PSU', status: 'upcoming', fy: 'yes',
    eligibility: 'Valid GATE 2027 score in your discipline. Each PSU sets its own minimum marks and age limit.',
    dates: [
      { d: '2027-03-19', t: 'GATE result (expected)', tentative: true },
    ],
    link: 'https://gate2027.iitm.ac.in', note: 'Some PSUs such as ONGC, IOCL and BHEL reportedly ran their latest drives with their own tests. Check each PSU careers page.'
  },
  {
    id: 'iit-jam-2027', name: 'IIT JAM 2027', org: 'IIT Kharagpur (on behalf of IITs)', cat: 'Research & PhD', status: 'closed', fy: 'yes',
    eligibility: 'Bachelor\'s degree including B.Tech. Final-year students can apply if they finish before admission. No age limit.',
    dates: [
      { d: '2026-10-24', t: 'Registration last date (per one source)' },
      { d: '2027-02-14', t: 'Exam date (one source)', tentative: true },
      { d: '2027-03-18', t: 'Result (one source)', tentative: true },
    ],
    link: 'https://jam.iitkgp.ac.in', note: 'Registration appears closed. Each institute sets its own eligibility, so check the program you want.'
  },
  {
    id: 'csir-net', name: 'CSIR UGC NET (Joint, Dec 2026)', org: 'NTA', cat: 'Research & PhD', status: 'closed', fy: 'conditional',
    eligibility: 'B.E./B.Tech with at least 55% (50% for SC, ST and PwBD) for JRF/NET. Final-year students may apply if they complete the degree within the prescribed period.',
    dates: [
      { d: '2026-11-05', t: 'Application closed (per one source)' },
      { d: '2026-12-19', t: 'Exam (19, 22, 27 Dec 2026)' },
    ],
    link: 'https://csirnet.nta.ac.in', note: 'For Assistant Professor and lectureship, a master\'s degree is required. A B.Tech alone is not enough for teaching posts.'
  },
  {
    id: 'ugc-net', name: 'UGC NET (teaching eligibility)', org: 'NTA', cat: 'Teaching', status: 'check', fy: 'no',
    eligibility: 'For Assistant Professor, a master\'s degree is needed. A B.Tech alone is not eligible.',
    dates: [],
    link: 'https://ugcnet.nta.ac.in', note: 'Not for B.Tech graduates unless you later do an M.Tech or M.Sc.'
  },
  {
    id: 'isro-sc-2026', name: 'ISRO Scientist / Engineer SC 2026', org: 'ISRO', cat: 'Research & PSU', status: 'closed', fy: 'unclear',
    eligibility: 'B.E./B.Tech in ECE, Mechanical or CSE with 65% or 6.84 CGPA. Final-year eligibility conflicts between sources.',
    dates: [
      { d: '2026-08-27', t: 'Notification (ICRB:03(EMC):2026)' },
      { d: '2026-09-16', t: 'Application closed' },
    ],
    link: 'https://www.isro.gov.in', note: 'Read the official advertisement for final-year wording.'
  },
  {
    id: 'nic-scientist-b-2026', name: 'NIC Scientist-B 2026', org: 'National Informatics Centre', cat: 'Research & PSU', status: 'closed', fy: 'yes',
    eligibility: 'B.E./B.Tech in CSE/IT, ECE or Data Science, plus a valid GATE 2024, 2025 or 2026 score.',
    dates: [
      { d: '2026-03-27', t: 'Applications opened' },
      { d: '2026-04-24', t: 'Applications closed' },
    ],
    link: 'https://recruitment.nic.in', note: '243 posts (one source reports 619 with Scientific Assistant). Cycle closed.'
  },
  {
    id: 'barc-oces-2026', name: 'BARC OCES / DGFS 2026', org: 'BARC (DAE)', cat: 'Research & PSU', status: 'closed', fy: 'yes',
    eligibility: 'B.E./B.Tech with at least 60%. Final-year students are eligible if the final marksheet is submitted by 31 Dec 2026 (per sources).',
    dates: [
      { d: '2025-12-22', t: 'Applications opened' },
      { d: '2026-01-21', t: 'Applications closed' },
    ],
    link: 'https://www.barc.gov.in', note: 'Stipend ₹74,000 per month during training, plus a 3-year bond. The next cycle is not announced yet.'
  },
  {
    id: 'tifr-gs', name: 'TIFR GS 2026 and project posts', org: 'TIFR', cat: 'Research & PhD', status: 'check', fy: 'conditional',
    eligibility: 'GS (PhD/I-PhD): 4-year B.E./B.Tech with 7.5 CGPA, or GATE 2024 to 2026 in EE, ECE or Mathematics. Project posts: B.E./B.Tech with 60%.',
    dates: [],
    link: 'https://www.tifr.res.in', note: 'Sources disagree on the 4-year degree condition. Check the official eligibility table.'
  },
  {
    id: 'ssc-cgl-2027', name: 'SSC CGL 2027', org: 'Staff Selection Commission', cat: 'Central govt', status: 'upcoming', fy: 'conditional',
    eligibility: 'Bachelor\'s degree in any discipline, age 18 to 32. Final-year students can apply if the degree is complete by the cut-off in the notice.',
    dates: [
      { d: '2027-04-01', t: 'Notification expected (Apr to Jun 2027)', tentative: true },
      { d: '2027-08-01', t: 'Tier-1 exam expected (Aug to Sep 2027)', tentative: true },
    ],
    link: 'https://ssc.gov.in', note: 'Not released yet. Dates are estimates from aggregator sites.'
  },
  {
    id: 'ssc-je-2026', name: 'SSC JE 2026', org: 'SSC', cat: 'Central govt', status: 'closed', fy: 'unclear',
    eligibility: 'B.E./B.Tech in the relevant engineering branch, or a 3-year diploma. Sources disagree on final-year students.',
    dates: [
      { d: '2026-09-02', t: 'Notification' },
      { d: '2026-09-22', t: 'Application closed' },
    ],
    link: 'https://ssc.gov.in', note: 'Cycle closed.'
  },
  {
    id: 'rrb-je-2026', name: 'RRB JE (CEN 04/2026)', org: 'Railway Recruitment Board', cat: 'Central govt', status: 'closed', fy: 'no',
    eligibility: 'Three-year diploma or B.E./B.Tech in the relevant stream. The qualification must be held by the closing date (13 Sep 2026).',
    dates: [
      { d: '2026-08-14', t: 'Applications opened' },
      { d: '2026-09-13', t: 'Applications closed' },
    ],
    link: 'https://www.rrbcdg.gov.in', note: 'Vacancies reported as 3,993 to 4,487 across sources.'
  },
  {
    id: 'rrb-ntpc-grad-2026', name: 'RRB NTPC Graduate (CEN 06/2026)', org: 'Railway Recruitment Board', cat: 'Central govt', status: 'closed', fy: 'no',
    eligibility: 'Bachelor\'s degree in any discipline, age 18 to 33 as on 1 Jan 2027. The degree must be held by the cut-off (6 Nov 2026).',
    dates: [
      { d: '2026-10-08', t: 'Applications opened' },
      { d: '2026-11-06', t: 'Applications closed (extended to 8 Nov per one source)' },
      { d: '2026-12-28', t: 'CBT 1 (tentative)', tentative: true },
    ],
    link: 'https://www.rrbcdg.gov.in', note: '3,548 vacancies. Application closed.'
  },
  {
    id: 'ibps-po-2026', name: 'IBPS PO 2026', org: 'IBPS', cat: 'Banking & finance', status: 'closed', fy: 'no',
    eligibility: 'Bachelor\'s degree in any discipline. The result must be declared by the cut-off (21 Jul 2026 per sources).',
    dates: [
      { d: '2026-07-21', t: 'Last date to apply (one source says 26 Jul)' },
    ],
    link: 'https://www.ibps.in', note: '6,715 to 7,365 vacancies across sources. Cycle closed.'
  },
  {
    id: 'sbi-po-2026', name: 'SBI PO 2026', org: 'State Bank of India', cat: 'Banking & finance', status: 'closed', fy: 'unclear',
    eligibility: 'Graduate in any discipline, age 21 to 30 as on 1 Apr 2026. Final-year rule not stated in the sources.',
    dates: [
      { d: '2026-06-18', t: 'Notification' },
      { d: '2026-07-08', t: 'Application closed' },
    ],
    link: 'https://sbi.bank.in/web/careers', note: 'Check the official advertisement (CRPD/PO/2026-27/09).'
  },
  {
    id: 'rbi-grade-b-2026', name: 'RBI Grade B 2026', org: 'Reserve Bank of India', cat: 'Banking & finance', status: 'closed', fy: 'unclear',
    eligibility: 'Bachelor\'s degree with at least 60% (50% for SC, ST and PwBD). Final-year rule not confirmed.',
    dates: [
      { d: '2026-04-29', t: 'Applications opened' },
      { d: '2026-05-20', t: 'Applications closed' },
    ],
    link: 'https://rbi.org.in', note: 'Cycle closed. Check the notice for final-year wording next time.'
  },
  {
    id: 'nabard-a-2026', name: 'NABARD Grade A 2026-27', org: 'NABARD', cat: 'Banking & finance', status: 'open', fy: 'conditional',
    eligibility: 'Graduate degree with the cut-off as per the detailed notice (still pending). Age 21 to 30.',
    dates: [
      { d: '2026-12-20', t: 'Short notice released' },
      { d: '2026-12-23', t: 'Applications expected to open' },
      { d: '2027-01-11', t: 'Last date (per most sources)' },
    ],
    link: 'https://www.nabard.org', note: '158 posts. Check the detailed notification before applying.'
  },
  {
    id: 'lic-aao', name: 'LIC AAO 2026', org: 'LIC', cat: 'Banking & finance', status: 'check', fy: 'no',
    eligibility: 'Bachelor\'s degree in any discipline, age 21 to 30. The degree must be complete by the cut-off in the notice.',
    dates: [],
    link: 'https://licindia.in', note: 'Sources conflict. LIC\'s site showed no new 2026 notice as of mid-Dec 2026.'
  },
  {
    id: 'drdo-ceptam-11', name: 'DRDO CEPTAM 11', org: 'DRDO', cat: 'Research & PSU', status: 'closed', fy: 'no',
    eligibility: 'Higher qualifications (B.Tech, B.E., M.Sc., PhD) held as on the eligibility date (1 Jan 2026) are NOT allowed.',
    dates: [
      { d: '2026-01-11', t: 'Application closed (per one source)' },
    ],
    link: 'https://drdo.gov.in', note: 'Not for B.Tech graduates, per the official notice.'
  },
  {
    id: 'army-tgc-145', name: 'Indian Army TGC-145 (July 2027 course)', org: 'Indian Army (IMA Dehradun)', cat: 'Defence', status: 'closed', fy: 'yes',
    eligibility: 'B.E./B.Tech in an engineering degree, unmarried men aged 20 to 27 on 1 Jul 2027. Final-year students can apply and must submit proof of passing by 1 Jul 2027.',
    dates: [
      { d: '2026-09-30', t: 'Applications opened' },
      { d: '2026-10-29', t: 'Applications closed' },
    ],
    link: 'https://joinindianarmy.nic.in', note: '30 vacancies, Permanent Commission. Watch for TGC-146 in the next cycle.'
  },
  {
    id: 'ongc-get-2026', name: 'ONGC Graduate Trainee (E1) 2026', org: 'ONGC', cat: 'PSU', status: 'closed', fy: 'no',
    eligibility: 'Full-time engineering degree in Petroleum, Mechanical, Chemical, Instrumentation, or Geology. The qualification must be held by the last date of application.',
    dates: [
      { d: '2026-07-17', t: 'Applications opened' },
      { d: '2026-07-31', t: 'Applications closed (one source says 6 Aug)' },
    ],
    link: 'https://www.ongcindia.com', note: '52 posts. Selection is by CBT and interview.'
  },
  {
    id: 'ntpc-eet-2026', name: 'NTPC Engineering Executive Trainee 2026 (GATE 2025)', org: 'NTPC', cat: 'PSU', status: 'closed', fy: 'unclear',
    eligibility: 'B.E./B.Tech/B.Sc (Engg), 65% (55% SC/ST/PwBD) and a valid GATE score. Sources disagree on final-year students.',
    dates: [
      { d: '2026-02-11', t: 'Applications opened' },
      { d: '2026-02-25', t: 'Applications closed' },
    ],
    link: 'https://www.ntpc.co.in', note: '515 posts in one cycle. Check the official notice for the next round.'
  },
  {
    id: 'powergrid-et-2027', name: 'POWERGRID Engineer Trainee 2027 (GATE 2027)', org: 'POWERGRID', cat: 'PSU', status: 'check', fy: 'conditional',
    eligibility: 'B.E./B.Tech with 60% or equivalent CGPA. Final-year students whose results come by 31 Aug 2027 can apply.',
    dates: [
      { d: '2026-09-24', t: 'Advertisement CC/03/2026 issued' },
      { d: '2027-02-06', t: 'GATE 2027 exam window begins' },
    ],
    link: 'https://www.powergrid.in', note: 'Confirm the application window on the official site.'
  },
  {
    id: 'iocl-gate-2027', name: 'IOCL Engineer through GATE 2027', org: 'Indian Oil Corporation', cat: 'PSU', status: 'check', fy: 'unclear',
    eligibility: 'Full-time B.E./B.Tech in Chemical, Civil, Electrical, Instrumentation or Mechanical with 65% (one aggregator). Final-year rule not confirmed.',
    dates: [],
    link: 'https://iocl.com', note: 'No official GATE 2027 notice found. A separate 2026 drive used its own CBT.'
  },
  {
    id: 'npcil-et-2026', name: 'NPCIL Executive Trainee 2026 (GATE)', org: 'NPCIL', cat: 'PSU', status: 'closed', fy: 'unclear',
    eligibility: 'B.E./B.Tech/B.Sc (Engg) or 5-year M.Tech with 60% and a valid GATE 2024, 2025 or 2026 score.',
    dates: [
      { d: '2026-04-10', t: 'Applications opened' },
      { d: '2026-04-30', t: 'Applications closed' },
    ],
    link: 'https://npcilcareers.co.in', note: '330 posts. One source says final-year students may apply provisionally, not confirmed.'
  },
  {
    id: 'drdo-scientist-b-2026', name: 'DRDO Scientist B (RAC Advt 157)', org: 'DRDO (RAC)', cat: 'Research & PSU', status: 'closed', fy: 'unclear',
    eligibility: 'B.E./B.Tech with a valid GATE score in the relevant discipline. Final-year rule not confirmed.',
    dates: [
      { d: '2026-06-19', t: 'Application closed (form extended to 30 Jun)' },
    ],
    link: 'https://rac.gov.in', note: 'Check rac.gov.in for the next Scientist B advertisement.'
  },
  {
    id: 'bel-trainee-2026', name: 'BEL Trainee Engineer 2026', org: 'Bharat Electronics Limited', cat: 'PSU', status: 'closed', fy: 'no',
    eligibility: 'Four-year B.E./B.Tech/B.Sc (Engg) with a pass class, from an AICTE-approved college. Degree must be held by the cut-off.',
    dates: [
      { d: '2026-11-26', t: 'Some unit applications closed' },
      { d: '2026-12-20', t: 'Ghaziabad pre-registration closed' },
    ],
    link: 'https://bel-india.in', note: 'Several unit-wise drives. The Ghaziabad drive is for internal candidates only.'
  },
  {
    id: 'cil-mt-2026', name: 'Coal India Management Trainee 2026', org: 'Coal India Limited', cat: 'PSU', status: 'closed', fy: 'conditional',
    eligibility: 'B.E./B.Tech in the relevant discipline. Final-year students may apply if results are due by 31 Aug 2026 (per one summary, not confirmed).',
    dates: [
      { d: '2026-06-21', t: 'Application closed (extended)' },
    ],
    link: 'https://www.coalindia.in', note: '660 posts across advertisements. Check the next cycle.'
  },
  {
    id: 'sail-mt-2026', name: 'SAIL Management Trainee (Technical)', org: 'Steel Authority of India', cat: 'PSU', status: 'check', fy: 'unclear',
    eligibility: 'B.E./B.Tech with 65% aggregate, age up to 28. Final-year rule not confirmed in the sources.',
    dates: [],
    link: 'https://sailcareers.com', note: 'Last cycle closed in Dec 2025. Next cycle expected but not confirmed.'
  },
  {
    id: 'ibps-so-2026', name: 'IBPS Specialist Officer (SO) XVI 2026', org: 'IBPS', cat: 'Banking & finance', status: 'closed', fy: 'unclear',
    eligibility: 'Degree in the relevant specialist discipline (IT, Engineering and others). Final-year rule not confirmed. Age 20 to 30.',
    dates: [
      { d: '2026-07-01', t: 'Applications opened' },
      { d: '2026-07-26', t: 'Last date (extended)' },
    ],
    link: 'https://www.ibps.in', note: 'Vacancies reported as 745 or 1,035 across sources.'
  },
  {
    id: 'nicl-ao-2026', name: 'NICL Administrative Officer (AO) 2026', org: 'National Insurance Co. Ltd.', cat: 'Banking & finance', status: 'closed', fy: 'no',
    eligibility: 'Graduate in any stream with 60% (55% SC/ST/PwBD), age 21 to 30. Final-year students are not eligible per sources.',
    dates: [
      { d: '2026-10-08', t: 'Applications opened' },
      { d: '2026-10-28', t: 'Applications closed' },
    ],
    link: 'https://nationalinsurance.nic.co.in', note: '321 vacancies. Cycle closed.'
  },
  {
    id: 'capf-ac-2026', name: 'UPSC CAPF Assistant Commandant 2026', org: 'UPSC', cat: 'Defence', status: 'closed', fy: 'conditional',
    eligibility: 'Bachelor\'s degree. Final-year students may apply provisionally (one guide, not confirmed against the notice). Age 20 to 25.',
    dates: [
      { d: '2026-02-20', t: 'Notice released' },
      { d: '2026-03-12', t: 'Applications closed' },
    ],
    link: 'https://upsc.gov.in', note: '349 posts (BSF, CRPF, CISF, SSB, ITBP). Cycle closed.'
  },
];
