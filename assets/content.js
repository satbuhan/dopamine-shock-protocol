// content.js — Rational Use of Dopamine in Shock and Acute Haemodynamic Instability
// Data only. Rendering logic lives in app.js.
// Co-authored by Dr. Özgür Karcıoğlu and Dr. Satuk Buğra Han Bozatlı.
// Source: "Figure 1. Rational use of dopamine in shock and acute
// haemodynamic instability" (authored flowchart, 40 references,
// extracted via an external LLM pass [Gemini], then independently
// re-verified against each primary source by Claude — see
// METHODOLOGY.md, "External verification").
// See METHODOLOGY.md for the fidelity rules this file follows: label/sub
// text is byte-for-byte as authored; meaning/rationale/refs are added
// research, independently verified against each primary source.

// Date this tool's content and citations were last built/checked
// together.
const VERIFIED = "2026-12-27";

const REFERENCES = [
  { id: 1, kind: "Sepsis-3 consensus definitions; independently verified.",
    text: "Singer, M., Deutschman, C.S., Seymour, C.W. et al. (2016) 'The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3)', JAMA, 315(8), pp. 801-810.",
    url: "https://doi.org/10.1001/jama.2016.0287" },
  { id: 2, kind: "ESICM consensus, circulatory shock and haemodynamic monitoring; independently verified.",
    text: "Cecconi, M., De Backer, D., Antonelli, M. et al. (2014) 'Consensus on circulatory shock and hemodynamic monitoring. Task force of the European Society of Intensive Care Medicine', Intensive Care Medicine, 40(12), pp. 1795-1815.",
    url: "https://doi.org/10.1007/s00134-014-3525-z" },
  { id: 3, kind: "Review, pharmacotherapy update on vasopressors and inotropes; independently verified.",
    text: "Jentzer, J.C., Coons, J.C., Link, C.B. and Schmidhofer, M. (2015) 'Pharmacotherapy Update on the Use of Vasopressors and Inotropes in the Intensive Care Unit', Journal of Cardiovascular Pharmacology and Therapeutics, 20(3), pp. 249-260.",
    url: "https://doi.org/10.1177/1074248414559838" },
  { id: 4, kind: "Review, inotropes and vasopressor agents in critically ill patients; independently verified.",
    text: "Bangash, M.N., Kong, M.L. and Pearse, R.M. (2012) 'Use of inotropes and vasopressor agents in critically ill patients', British Journal of Pharmacology, 165(7), pp. 2015-2033.",
    url: "https://doi.org/10.1111/j.1476-5381.2011.01588.x" },
  { id: 5, kind: "SOAP II trial, dopamine vs norepinephrine; independently verified.",
    text: "De Backer, D., Biston, P., Devriendt, J. et al. (2010) 'Comparison of Dopamine and Norepinephrine in the Treatment of Shock', New England Journal of Medicine, 362(9), pp. 779-789.",
    url: "https://doi.org/10.1056/NEJMoa0907118" },
  { id: 6, kind: "Meta-analysis, dopamine vs norepinephrine in septic shock; independently verified.",
    text: "De Backer, D., Aldecoa, C., Njimi, H. and Vincent, J.L. (2012) 'Dopamine versus norepinephrine in the treatment of septic shock: a meta-analysis', Critical Care Medicine, 40(3), pp. 725-730.",
    url: "https://doi.org/10.1097/CCM.0b013e31823778ee" },
  { id: 7, kind: "Systematic review/meta-analysis, vasopressors for septic shock; independently verified.",
    text: "Avni, T., Lador, A., Lev, S., Leibovici, L., Paul, M. and Grossman, A. (2015) 'Vasopressors for the Treatment of Septic Shock: Systematic Review and Meta-Analysis', PLoS One, 10(8), e0129305.",
    url: "https://doi.org/10.1371/journal.pone.0129305" },
  { id: 8, kind: "Cochrane systematic review, vasopressors for hypotensive shock; independently verified.",
    text: "Gamper, G., Havel, C., Arrich, J. et al. (2016) 'Vasopressors for hypotensive shock', Cochrane Database of Systematic Reviews, 2(2), CD003709.",
    url: "https://doi.org/10.1002/14651858.CD003709.pub4" },
  { id: 9, kind: "ANZICS trial, low-dose dopamine and renal dysfunction; independently verified.",
    text: "Bellomo, R., Chapman, M., Finfer, S., Hickling, K. and Myburgh, J. (2000) 'Low-dose dopamine in patients with early renal dysfunction: a placebo-controlled randomised trial. Australian and New Zealand Intensive Care Society (ANZICS) Clinical Trials Group', Lancet, 356(9248), pp. 2139-2143.",
    url: "https://doi.org/10.1016/S0140-6736(00)03495-4" },
  { id: 10, kind: "Meta-analysis, low-dose dopamine and renal outcomes; independently verified.",
    text: "Friedrich, J.O., Adhikari, N., Herridge, M.S. and Beyene, J. (2005) 'Meta-analysis: low-dose dopamine increases urine output but does not prevent renal dysfunction or death', Annals of Internal Medicine, 142(7), pp. 510-524.",
    url: "https://doi.org/10.7326/0003-4819-142-7-200504050-00010" },
  { id: 11, kind: "Surviving Sepsis Campaign 2021 guidelines; independently verified.",
    text: "Evans, L., Rhodes, A., Alhazzani, W. et al. (2021) 'Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021', Critical Care Medicine, 49(11), pp. e1063-e1143.",
    url: "https://doi.org/10.1097/CCM.0000000000005337" },
  { id: 12, kind: "Review, anterior pituitary function and dopamine treatment; independently verified.",
    text: "Van den Berghe, G. and de Zegher, F. (1996) 'Anterior pituitary function during critical illness and dopamine treatment', Critical Care Medicine, 24(9), pp. 1580-1590.",
    url: "https://doi.org/10.1097/00003246-199609000-00024" },
  { id: 13, kind: "Study, low-dose dopamine and renal perfusion in acute renal failure; independently verified.",
    text: "Lauschke, A., Teichgräber, U.K., Frei, U. and Eckardt, K.U. (2006) \"'Low-dose' dopamine worsens renal perfusion in patients with acute renal failure\", Kidney International, 69(9), pp. 1669-1674.",
    url: "https://doi.org/10.1038/sj.ki.5000310" },
  { id: 14, kind: "Cohort, safety of peripheral IV vasoactive medication; independently verified.",
    text: "Cardenas-Garcia, J., Schaub, K.F., Belchikov, Y.G., Narasimhan, M., Koenig, S.J. and Mayo, P.H. (2015) 'Safety of peripheral intravenous administration of vasoactive medication', Journal of Hospital Medicine, 10(9), pp. 581-585.",
    url: "https://doi.org/10.1002/jhm.2394" },
  { id: 15, kind: "Review, extravasation of noncytotoxic drugs; independently verified.",
    text: "Le, A. and Patel, S. (2014) 'Extravasation of Noncytotoxic Drugs: A Review of the Literature', Annals of Pharmacotherapy, 48(7), pp. 870-886.",
    url: "https://doi.org/10.1177/1060028014527820" },
  { id: 16, kind: "RCT, dopamine vs norepinephrine in septic shock; independently verified.",
    text: "Patel, G.P., Grahe, J.S., Sperry, M. et al. (2010) 'Efficacy and safety of dopamine versus norepinephrine in the management of septic shock', Shock, 33(4), pp. 375-380.",
    url: "https://doi.org/10.1097/SHK.0b013e3181c6ba6f" },
  { id: 17, kind: "Systematic review, norepinephrine or dopamine for septic shock; independently verified.",
    text: "Vasu, T.S., Cavallazzi, R., Hirani, A., Kaplan, G., Leiby, B. and Marik, P.E. (2012) 'Norepinephrine or dopamine for septic shock: systematic review of randomized clinical trials', Journal of Intensive Care Medicine, 27(3), pp. 172-178.",
    url: "https://doi.org/10.1177/0885066610396312" },
  { id: 18, kind: "SOAP study, dopamine administration and outcome; independently verified.",
    text: "Sakr, Y., Reinhart, K., Vincent, J.L. et al. (2006) 'Does dopamine administration in shock influence outcome? Results of the Sepsis Occurrence in Acutely Ill Patients (SOAP) Study', Critical Care Medicine, 34(3), pp. 589-597.",
    url: "https://doi.org/10.1097/01.CCM.0000201896.45809.E3" },
  { id: 19, kind: "PRISMA-compliant meta-analysis, dopamine vs norepinephrine in cardiogenic shock; independently verified.",
    text: "Rui, Q., Jiang, Y., Chen, M., Zhang, N., Yang, H. and Zhou, Y. (2017) 'Dopamine versus norepinephrine in the treatment of cardiogenic shock: A PRISMA-compliant meta-analysis', Medicine (Baltimore), 96(43), e8402.",
    url: "https://doi.org/10.1097/MD.0000000000008402" },
  { id: 20, kind: "ROSE AHF trial, low-dose dopamine in acute heart failure; independently verified.",
    text: "Chen, H.H., Anstrom, K.J., Givertz, M.M. et al. (2013) 'Low-dose dopamine or low-dose nesiritide in acute heart failure with renal dysfunction: the ROSE acute heart failure randomized trial', JAMA, 310(23), pp. 2533-2543.",
    url: "https://doi.org/10.1001/jama.2013.282190" },
  { id: 21, kind: "DAD-HF II trial, furosemide with/without dopamine; independently verified.",
    text: "Triposkiadis, F.K., Butler, J., Karayannis, G. et al. (2014) 'Efficacy and safety of high dose versus low dose furosemide with or without dopamine infusion: the Dopamine in Acute Decompensated Heart Failure II (DAD-HF II) trial', International Journal of Cardiology, 172(1), pp. 115-121.",
    url: "https://doi.org/10.1016/j.ijcard.2013.12.276" },
  { id: 22, kind: "RCT, dopamine vs epinephrine in paediatric septic shock; independently verified.",
    text: "Ventura, A.M.C., Shieh, H.H., Bousso, A. et al. (2015) 'Double-Blind Prospective Randomized Controlled Trial of Dopamine Versus Epinephrine as First-Line Vasoactive Drugs in Pediatric Septic Shock', Critical Care Medicine, 43(11), pp. 2292-2302.",
    url: "https://doi.org/10.1097/CCM.0000000000001260" },
  { id: 23, kind: "RCT, dopamine vs epinephrine in paediatric fluid-refractory septic shock; independently verified.",
    text: "Ramaswamy, K.N., Singhi, S., Jayashree, M., Bansal, A. and Nallasamy, K. (2016) 'Double-Blind Randomized Clinical Trial Comparing Dopamine and Epinephrine in Pediatric Fluid-Refractory Hypotensive Septic Shock', Pediatric Critical Care Medicine, 17(11), pp. e502-e512.",
    url: "https://doi.org/10.1097/PCC.0000000000000954" },
  { id: 24, kind: "PrePACE feasibility trial, prehospital pacing vs conventional treatment; independently verified.",
    text: "Morrison, L.J., Long, J., Vermeulen, M. et al. (2008) \"A randomized controlled feasibility trial comparing safety and effectiveness of prehospital pacing versus conventional treatment: 'PrePACE'\", Resuscitation, 76(3), pp. 341-349.",
    url: "https://doi.org/10.1016/j.resuscitation.2007.08.008" },
  { id: 25, kind: "HIP trial, dopamine for hypotension in preterm infants; independently verified.",
    text: "Dempsey, E.M., Barrington, K.J., Marlow, N. et al. (2021) 'Hypotension in Preterm Infants (HIP) randomised trial', Archives of Disease in Childhood — Fetal and Neonatal Edition, 106(4), pp. 398-403.",
    url: "https://doi.org/10.1136/archdischild-2020-320241" },
  { id: 26, kind: "Review, cardiogenic shock; independently verified.",
    text: "Vahdatpour, C., Collins, D. and Goldberg, S. (2019) 'Cardiogenic Shock', Journal of the American Heart Association, 8(8), e011991.",
    url: "https://doi.org/10.1161/JAHA.119.011991" },
  { id: 27, kind: "Systematic review/meta-analysis, noradrenaline vs other vasopressors in cardiogenic shock; independently verified.",
    text: "Hosoya, Y., Yamamoto, M., Hanada, H. et al. (2025) 'Comparative Efficacy of Noradrenaline vs. Other Vasopressors on Outcomes in Patients With Cardiogenic Shock — A Systematic Review and Meta-Analysis', Circulation Reports, 7(12), pp. 1154-1161.",
    url: "https://doi.org/10.1253/circrep.CR-25-0188" },
  { id: 28, kind: "Network meta-analysis, vasopressors/inotropes in AMI-related cardiogenic shock; independently verified.",
    text: "Ali, A.O.H., Ameer, F., Ibrahim, A.A. et al. (2026) 'Comparative Efficacy and Safety of Vasopressors and Inotropes in Acute Myocardial Infarction-Related Cardiogenic Shock: A Systematic Review and Network Meta Analysis of Randomized and Observational Studies', Cureus, 18(1), e102204.",
    url: "https://doi.org/10.7759/cureus.102204" },
  { id: 29, kind: "Systematic review/meta-analysis, vasopressors/inotropes in AMI-related cardiogenic shock; independently verified.",
    text: "Karami, M., Hemradj, V.V., Ouweneel, D.M. et al. (2020) 'Vasopressors and Inotropes in Acute Myocardial Infarction Related Cardiogenic Shock: A Systematic Review and Meta-Analysis', Journal of Clinical Medicine, 9(7), 2051.",
    url: "https://doi.org/10.3390/jcm9072051" },
  { id: 30, kind: "Cochrane systematic review, inotropic/vasodilator strategies in cardiogenic shock; independently verified.",
    text: "Uhlig, K., Efremov, L., Tongers, J. et al. (2020) 'Inotropic agents and vasodilator strategies for the treatment of cardiogenic shock or low cardiac output syndrome', Cochrane Database of Systematic Reviews, 11(11), CD009669.",
    url: "https://doi.org/10.1002/14651858.CD009669.pub4" },
  { id: 31, kind: "CardShock study, real-life vasopressor/inotrope use in cardiogenic shock; independently verified.",
    text: "Tarvasmäki, T., Lassus, J., Varpula, M. et al. (2016) 'Current real-life use of vasopressors and inotropes in cardiogenic shock — adrenaline use is associated with excess organ injury and mortality', Critical Care, 20(1), 208.",
    url: "https://doi.org/10.1186/s13054-016-1387-1" },
  { id: 32, kind: "AHA scientific statement, contemporary management of cardiogenic shock; independently verified.",
    text: "van Diepen, S., Katz, J.N., Albert, N.M. et al. (2017) 'Contemporary Management of Cardiogenic Shock: A Scientific Statement From the American Heart Association', Circulation, 136(16), pp. e232-e268.",
    url: "https://doi.org/10.1161/CIR.0000000000000525" },
  { id: 33, kind: "2025 AHA Adult Advanced Life Support guidelines; independently verified.",
    text: "Wigginton, J.G., Agarwal, S., Bartos, J.A. et al. (2025) 'Part 9: Adult Advanced Life Support: 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care', Circulation, 152(16 Suppl 2), pp. S538-S577.",
    url: "https://doi.org/10.1161/CIR.0000000000001376" },
  { id: 34, kind: "2018 ACC/AHA/HRS bradycardia guideline; independently verified.",
    text: "Kusumoto, F.M., Schoenfeld, M.H., Barrett, C. et al. (2019) '2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay', Circulation, 140(8), pp. e382-e482.",
    url: "https://doi.org/10.1161/CIR.0000000000000628" },
  { id: 35, kind: "DAD-HF trial, dopamine infusion and renal function in heart failure; independently verified.",
    text: "Giamouzis, G., Butler, J., Starling, R.C. et al. (2010) 'Impact of dopamine infusion on renal function in hospitalized heart failure patients: results of the Dopamine in Acute Decompensated Heart Failure (DAD-HF) Trial', Journal of Cardiac Failure, 16(12), pp. 922-930.",
    url: "https://doi.org/10.1016/j.cardfail.2010.07.246" },
  { id: 36, kind: "2021 ESC heart failure guidelines; independently verified.",
    text: "McDonagh, T.A., Metra, M., Adamo, M. et al. (2021) '2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure', European Heart Journal, 42(36), pp. 3599-3726.",
    url: "https://doi.org/10.1093/eurheartj/ehab368" },
  { id: 37, kind: "Surviving Sepsis Campaign paediatric guidelines; independently verified.",
    text: "Weiss, S.L., Peters, M.J., Alhazzani, W. et al. (2020) 'Surviving Sepsis Campaign International Guidelines for the Management of Septic Shock and Sepsis-Associated Organ Dysfunction in Children', Pediatric Critical Care Medicine, 21(2), pp. e52-e106.",
    url: "https://doi.org/10.1097/PCC.0000000000002198" },
  { id: 38, kind: "Systematic review/meta-analysis, cardiovascular medications in neonatal hypotension; independently verified.",
    text: "Sarafidis, K., Verykouki, E., Nikopoulos, S. et al. (2022) 'Systematic Review and Meta-Analysis of Cardiovascular Medications in Neonatal Hypotension', Biomedicine Hub, 7(2), pp. 70-79.",
    url: "https://doi.org/10.1159/000525133" },
  { id: 39, kind: "HIP trial, 2-year outcomes; independently verified.",
    text: "Marlow, N., Barrington, K.J., O'Donnell, C.P.F. et al. (2025) 'Outcomes of extremely preterm infants who participated in a randomised trial of dopamine for treatment of hypotension (the HIP trial) at 2 years corrected age', Archives of Disease in Childhood — Fetal and Neonatal Edition, 110(6), pp. 542-547.",
    url: "https://doi.org/10.1136/archdischild-2024-327894" },
  { id: 40, kind: "Review, immunomodulatory effects of dopamine in general inflammation; independently verified.",
    text: "Beck, G.Ch., Brinkkoetter, P., Hanusch, C. et al. (2004) 'Clinical review: Immunomodulatory effects of dopamine in general inflammation', Critical Care, 8(6), pp. 485-491.",
    url: "https://doi.org/10.1186/cc2879" }
];

const NODES = [
  {
    id: "entry",
    type: "entry point",
    label: "Haemodynamic instability requiring vasoactive support",
    meaning: "Entry point for any acutely unstable patient — adult, child, or neonate — with circulatory failure or unstable bradycardia requiring pharmacological blood pressure, chronotropic, or perfusion support.",
    rationale: "Acute circulatory failure leads to cellular hypoxia, irreversible organ dysfunction, and death if perfusion pressure is not promptly restored when fluids alone are insufficient or inappropriate.",
    refs: [1, 2]
  },
  {
    id: "assess",
    type: "action",
    label: "Resuscitate (fluids as indicated) • ECG monitoring • arterial line",
    sub: "Identify the dominant haemodynamic phenotype (clinical + POCUS)",
    meaning: "Perform fluid resuscitation where appropriate, establish continuous electrocardiographic and invasive arterial pressure monitoring, and classify the shock/instability mechanism using clinical perfusion markers and point-of-care ultrasound (POCUS) before or alongside vasoactive selection.",
    rationale: "Vasopressors are indicated when fluid resuscitation is insufficient or inappropriate; POCUS and clinical assessment identify the underlying phenotype (vasodilatory, cardiogenic, bradycardic) so vasoactive therapy targets the true physiological deficit, while ECG and arterial lines detect arrhythmias and rapid pressure swings.",
    refs: [2, 11]
  },

  {
    id: "phen-septic",
    type: "phenotype",
    label: "Adult septic / vasodilatory shock",
    meaning: "The dominant phenotype is vasodilatory — septic or otherwise — with low systemic vascular resistance as the primary circulatory problem.",
    rationale: "Phenotyping drives agent selection: a vasodilatory process calls for a potent α1-vasoconstrictor as first-line therapy.",
    refs: [2, 11]
  },
  {
    id: "phen-cardiogenic",
    type: "phenotype",
    label: "Cardiogenic shock",
    meaning: "The dominant phenotype is primary pump failure — the heart cannot generate adequate cardiac output despite adequate or elevated filling pressures.",
    rationale: "Cardiogenic shock calls for a different pressor strategy than vasodilatory shock, since the myocardium is already failing and cannot tolerate added arrhythmic or oxygen-demand burden.",
    refs: [26, 32]
  },
  {
    id: "phen-brady",
    type: "phenotype",
    label: "Symptomatic bradycardia",
    meaning: "The dominant problem is an inappropriately slow heart rate causing hypoperfusion, hypotension, or altered mental status.",
    rationale: "Symptomatic bradycardia is a chronotropic problem first, not primarily a vasoconstriction problem, which is why its first-line therapy (atropine, then pacing) differs from the other phenotypes.",
    refs: [24, 34]
  },
  {
    id: "phen-peds",
    type: "phenotype",
    label: "Children / neonates",
    meaning: "The patient is a child or neonate, for whom the evidence base and preferred first-line agents diverge from the adult pathways above.",
    rationale: "Paediatric and neonatal physiology, trial evidence, and endocrine sensitivity to dopamine differ enough from adult data that age group is treated as its own branching decision rather than folded into the adult phenotypes.",
    refs: [12, 22, 23]
  },

  {
    id: "tx-septic",
    type: "action",
    label: "Norepinephrine is first-line (SSC 2021)",
    sub: "Dopamine ONLY if norepinephrine unavailable, or bradycardia with low arrhythmic risk: start 5 µg/kg/min, titrate to MAP ≥ 65 mmHg (≤ 20)",
    meaning: "Use norepinephrine first-line in adult septic or vasodilatory shock; restrict dopamine strictly to resource-limited settings lacking norepinephrine, or to rare patients with absolute/relative bradycardia and low risk of tachyarrhythmia.",
    rationale: "In RCTs (e.g. SOAP II) and meta-analyses, dopamine offers no survival benefit over norepinephrine — and pooled data suggest higher mortality — while roughly doubling arrhythmic events (24.1% vs. 12.4% in SOAP II; RR 2.34 in meta-analysis); dopamine is also a weaker α1-vasoconstrictor.",
    dose: [["Dopamine starting dose", "5 µg/kg/min continuous IV infusion"], ["Target", "MAP ≥ 65 mmHg"], ["Usual maximum", "≤ 20 µg/kg/min"]],
    refs: [4, 5, 6, 7, 8, 11, 16, 17, 18]
  },
  {
    id: "tx-cardiogenic",
    type: "action",
    label: "Norepinephrine ± inotrope (dobutamine/milrinone); consider MCS if refractory",
    sub: "AVOID dopamine (↑ arrhythmia, ↑ mortality); brief bridge only if hypotension with bradycardia",
    meaning: "Treat hypotensive cardiogenic shock with norepinephrine, adding an inodilator (dobutamine or milrinone) or mechanical circulatory support (MCS) if refractory; avoid dopamine except as a temporary bridge in hypotensive patients with inappropriate bradycardia awaiting revascularisation or pacing.",
    rationale: "Dopamine increases myocardial oxygen consumption and is strongly pro-arrhythmic in an ischaemic or failing ventricle; both the SOAP II cardiogenic-shock subgroup (P = 0.03) and dedicated meta-analyses showed higher 28-day mortality (RR 1.61) and arrhythmias (RR 3.43) compared with norepinephrine.",
    cautions: ["Avoid in the presence of tachycardia, atrial fibrillation, or ventricular ectopy — no separate cardiogenic dose is specified beyond general bridge titration."],
    refs: [5, 19, 26, 27, 28, 29, 30, 32]
  },
  {
    id: "tx-brady",
    type: "action",
    label: "Atropine; treat reversible causes",
    sub: "If unresponsive: dopamine 5–20 µg/kg/min OR epinephrine infusion OR transcutaneous pacing → arrange transvenous / permanent pacing",
    meaning: "Administer atropine first and correct reversible causes (e.g. hyperkalaemia, drug toxicity, acute myocardial ischaemia); if unstable bradycardia persists, start a dopamine infusion (or epinephrine infusion, or transcutaneous pacing) as a bridge to transvenous or permanent pacing.",
    rationale: "Dopamine provides β1-mediated chronotropy and pressor support when pacing is unavailable, ineffective, or poorly tolerated; supported by 2025 AHA ALS and 2018 ACC/AHA/HRS guidelines and the PrePACE feasibility trial, which showed comparable survival to prehospital transcutaneous pacing (70% vs. 69%).",
    dose: [["Dopamine", "5–20 µg/kg/min continuous IV infusion, titrated to heart rate and perfusion"]],
    refs: [24, 33, 34]
  },
  {
    id: "tx-peds",
    type: "action",
    label: "Paediatric septic shock: epinephrine or norepinephrine preferred over dopamine",
    sub: "Neonates: dopamine may be used if treatment needed; guide by perfusion; note endocrine effects",
    meaning: "In fluid-refractory paediatric septic shock, choose epinephrine or norepinephrine rather than dopamine; in neonates with hypotension judged to require treatment, dopamine remains an option if guided by clinical/echocardiographic perfusion rather than blood-pressure numbers alone, keeping pituitary suppression in mind.",
    rationale: "Paediatric septic-shock RCTs showed higher 28-day mortality (20.6% vs. 7%, OR 6.5) and slower 1-hour shock resolution (13% vs. 41%) with dopamine vs. epinephrine, plus healthcare-associated-infection signals. In neonates, dopamine raises blood pressure more effectively than dobutamine (OR 3.06), though long-term neurodevelopmental benefit is unproven (HIP trial) and D2-receptor agonism suppresses prolactin, growth hormone, and TSH — associated with lower height/weight at 2 years.",
    cautions: ["Individualise titration by clinical and echocardiographic perfusion; avoid prolonged infusion.", "Specific neonatal/paediatric µg/kg/min range is not printed in the authored text or box — titrate to perfusion endpoints rather than a fixed rate."],
    refs: [12, 22, 23, 25, 37, 38, 39, 40]
  },

  {
    id: "monitoring",
    type: "action",
    label: "If dopamine is used: continuous ECG • invasive arterial pressure",
    sub: "Perfusion (CRT, mottling, urine output, lactate) • inspect infusion site • secure / central line for prolonged or high-dose infusion",
    meaning: "Whenever any of the four pathways results in dopamine administration, institute continuous rhythm and invasive arterial blood-pressure monitoring, track tissue-perfusion markers (capillary refill time, skin mottling, mental status, urine output, lactate), inspect peripheral IV sites frequently, and transition to a central venous catheter for prolonged or high-dose therapy.",
    rationale: "Inter-patient plasma levels overlap across dose bands, so clinical end-points must guide titration; dopamine is a potent vesicant capable of causing ischaemic skin necrosis upon extravasation and frequently causes tachyarrhythmias.",
    dose: [["Peripheral IV", "acceptable initially only via a large, proximal vein with frequent inspection"], ["Central line", "required for prolonged or high-dose infusion"]],
    cautions: ["Markedly reduce the starting dose if the patient is on MAO inhibitors.", "Never co-infuse with alkaline solutions such as sodium bicarbonate."],
    refs: [2, 3, 14, 15]
  },

  {
    id: "safety-decision",
    type: "decision",
    label: "Tachyarrhythmia, extravasation, or MAP not reached at moderate dose?",
    meaning: "Ongoing bedside reassessment asking whether the patient has developed marked sinus tachycardia or a new atrial/ventricular arrhythmia, suffered IV extravasation, or failed to achieve target perfusion pressure at moderate dopamine infusion rates.",
    rationale: "Escalating dopamine in the face of an inadequate α1 pressor response compounds β1-driven arrhythmia and myocardial-ischaemia risk without reliably achieving MAP targets, while extravasation causes progressive local vasoconstrictive necrosis.",
    dose: [["Target", "MAP ≥ 65 mmHg (adult vasodilatory shock)"], ["Tachycardia threshold (as authored)", "HR > ~120 bpm, or any new arrhythmia"], ["Moderate dose band", "3–10 µg/kg/min"]],
    refs: [4, 5, 6, 8, 11, 15, 16]
  },
  {
    id: "continue-wean",
    type: "action",
    label: "Continue lowest effective dose; wean gradually (avoid abrupt stop)",
    meaning: "If haemodynamic and perfusion goals are met without arrhythmia or extravasation, maintain the minimum effective infusion rate and taper gradually once stability allows.",
    rationale: "Minimising dose and duration limits cumulative arrhythmia, pituitary suppression, and immunomodulatory hazards; because dopamine's plasma half-life is only a few minutes, abrupt cessation or line interruption precipitates rebound hypotension.",
    refs: [3, 12, 40]
  },
  {
    id: "switch-agent",
    type: "action",
    label: "Switch agent: norepinephrine / epinephrine or pacing; phentolamine for extravasation",
    meaning: "Immediately transition off dopamine to norepinephrine, epinephrine, or cardiac pacing as clinically indicated; if extravasation occurred, stop the infusion, move to a different site, and infiltrate the affected area with phentolamine (topical nitroglycerin is also noted in the source text).",
    rationale: "Norepinephrine and epinephrine provide stronger, less arrhythmogenic pressor/inotropic profiles depending on shock type; pacing definitively resolves refractory bradycardia; and α-adrenergic blockade with phentolamine reverses intense local vasoconstriction to prevent tissue necrosis.",
    dose: [["Phentolamine", "local infiltration per product labelling or institutional protocol"]],
    refs: [5, 8, 11, 14, 15, 33, 37]
  },

  {
    id: "no-renal-dose",
    type: "standing caveat",
    tone: "note",
    label: "Do NOT use 'renal-dose' dopamine for renal protection or diuresis in AHF",
    meaning: "Explicit prohibition against administering low-dose dopamine either to prevent/treat acute kidney injury (AKI) or to augment loop-diuretic decongestion in acute decompensated heart failure (AHF). This is a standing caveat, not one more step in the sequence above — it applies across the whole algorithm, which is why it floats free of the main flow.",
    rationale: "Landmark trials and meta-analyses (ANZICS; the Friedrich 61-trial meta-analysis) proved low-dose dopamine produces only a transient day-1 urine-output rise with zero benefit on creatinine, renal replacement therapy, or mortality, while Doppler data show it worsens renal vascular resistance in established AKI (especially age > 55 years). Similarly, ROSE-AHF and DAD-HF II showed no benefit on 72-hour diuresis, cystatin C, dyspnoea, mortality, or rehospitalisation in AHF.",
    dose: [["'Low-dose' / 'renal-dose' dopamine (as authored)", "1–3 µg/kg/min"], ["AHF trial doses tested", "2–5 µg/kg/min"]],
    refs: [9, 10, 13, 20, 21, 35, 36]
  }
];

const GLOSSARY = [
  { match: "MAP", full: "mean arterial pressure", def: "The average pressure driving organ perfusion across the cardiac cycle; a common resuscitation target (often ≥ 65 mmHg) in shock states." },
  { match: "POCUS", full: "point-of-care ultrasound", def: "Bedside ultrasound performed by the treating clinician to rapidly assess cardiac function, volume status, and shock phenotype." },
  { match: "MCS", full: "mechanical circulatory support", def: "Devices (e.g. intra-aortic balloon pump, ECMO, percutaneous ventricular assist devices) that mechanically augment or replace cardiac output in refractory cardiogenic shock." },
  { match: "ECG", full: "electrocardiogram", def: "Continuous electrical monitoring of cardiac rhythm, used here to detect arrhythmias precipitated by vasoactive agents." },
  { match: "CRT", full: "capillary refill time", def: "A bedside perfusion marker — the time for skin colour to return after pressure is applied and released; prolongation suggests inadequate peripheral perfusion." },
  { match: "AKI", full: "acute kidney injury", def: "An abrupt decline in kidney function, historically (and incorrectly) believed to be preventable with low-dose 'renal-dose' dopamine." },
  { match: "AHF", full: "acute (decompensated) heart failure", def: "An episode of worsening heart-failure signs and symptoms requiring urgent therapy, distinct from the cardiogenic-shock phenotype addressed elsewhere in this algorithm." },
  { match: "SOAP II", def: "A large multicentre RCT (De Backer et al., 2010) comparing dopamine with norepinephrine as first-line vasopressor in shock, which found more arrhythmic events with dopamine and higher mortality in its cardiogenic-shock subgroup." },
  { match: "HIP trial", full: "Hypotension in Preterm Infants trial", def: "A randomised trial of dopamine versus placebo for hypotension in extremely preterm infants, used here as the primary evidence on long-term neurodevelopmental outcomes." },
  { match: "SSC", full: "Surviving Sepsis Campaign", def: "The international guideline body whose periodically updated recommendations (cited here: 2021 adult, and the paediatric guideline) set first-line vasopressor recommendations in septic shock." }
];

const AGENTS = [
  "dopamine", "norepinephrine", "epinephrine", "atropine", "dobutamine",
  "milrinone", "phentolamine", "nitroglycerin", "nesiritide"
];
