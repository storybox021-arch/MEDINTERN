/**
 * MEDINTERN - Clinical Companion & NEET PG Revision App
 * Core Application JavaScript Logic
 */

// ==========================================================================
// 1. DATA INITIALIZATION & CONSTANTS
// ==========================================================================

const DEFAULT_ROTATIONS = [
    { id: 'community', name: 'Community Medicine', duration: 91, completed: 0, status: 'active' },
    { id: 'medicine', name: 'General Medicine', duration: 42, completed: 0, status: 'upcoming' },
    { id: 'surgery', name: 'General Surgery', duration: 42, completed: 0, status: 'upcoming' },
    { id: 'lab_science', name: 'Lab Sciences', duration: 7, completed: 0, status: 'upcoming' },
    { id: 'obg', name: 'Obstetrics & Gynecology', duration: 49, completed: 0, status: 'upcoming' },
    { id: 'pediatrics', name: 'Pediatrics', duration: 21, completed: 0, status: 'upcoming' },
    { id: 'em_fm', name: 'EM & Family Medicine', duration: 21, completed: 0, status: 'upcoming' },
    { id: 'psychiatry', name: 'Psychiatry', duration: 14, completed: 0, status: 'upcoming' },
    { id: 'anaesthesia', name: 'Anaesthesia', duration: 14, completed: 0, status: 'upcoming' },
    { id: 'ortho', name: 'Orthopedics', duration: 14, completed: 0, status: 'upcoming' },
    { id: 'ent', name: 'E.N.T.', duration: 14, completed: 0, status: 'upcoming' },
    { id: 'ophthal', name: 'Ophthalmology', duration: 14, completed: 0, status: 'upcoming' },
    { id: 'derm', name: 'Dermatology', duration: 7, completed: 0, status: 'upcoming' },
    { id: 'electives', name: 'Elective Posting', duration: 14, completed: 0, status: 'upcoming' }
];

const DEFAULT_PROCEDURES = [
    { name: 'Wound Suturing', observed: 0, assisted: 0, performed: 0, target: 10 },
    { name: 'Urinary Catheterisation (Male/Female)', observed: 0, assisted: 0, performed: 0, target: 5 },
    { name: 'Wound Dressing & Bandaging', observed: 0, assisted: 0, performed: 0, target: 15 },
    { name: 'IV Cannulation', observed: 0, assisted: 0, performed: 0, target: 20 },
    { name: 'Nasogastric (NG) Tube Insertion', observed: 0, assisted: 0, performed: 0, target: 5 },
    { name: 'Arterial Blood Gas (ABG) Puncture', observed: 0, assisted: 0, performed: 0, target: 5 },
    { name: 'Lumbar Puncture (LP)', observed: 0, assisted: 0, performed: 0, target: 2 },
    { name: 'Ascitic or Pleural Tap', observed: 0, assisted: 0, performed: 0, target: 3 },
    { name: 'Venepuncture (Blood Collection)', observed: 0, assisted: 0, performed: 0, target: 30 }
];

const DRUG_FORMULARY = [
    {
        name: 'Paracetamol 500 mg (Tablet)',
        class: 'Analgesic & Antipyretic',
        indications: 'Mild to moderate pain, pyrexia/fever.',
        dosageAdult: '1 to 2 tablets (500mg - 1000mg) orally every 4 to 6 hours as needed. Maximum 4 g (8 tablets) daily.',
        dosagePed: '10 to 15 mg/kg per dose orally every 4 to 6 hours. Maximum 60 mg/kg/day.',
        sideEffects: 'Nausea, dyspepsia, rash. Hepatotoxicity in severe overdose.',
        warnings: 'Avoid combining with other paracetamol-containing products. Exercise caution in chronic alcoholics.',
        contraindications: 'Severe hepatic impairment, active liver failure, hypersensitivity.'
    },
    {
        name: 'Diclofenac 50 mg (Tablet)',
        class: 'Non-Steroidal Anti-inflammatory Drug (NSAID)',
        indications: 'Acute post-traumatic pain, osteoarthritis, rheumatoid arthritis, dysmenorrhea.',
        dosageAdult: '50 mg (1 tablet) orally 2 to 3 times daily, preferably after food.',
        dosagePed: 'Usually not recommended for children in this strength. (Juvenile arthritis: 1-3 mg/kg/day in divided doses).',
        sideEffects: 'Epigastric pain, dyspepsia, peptic ulcers, GI bleeding, elevated LFTs, renal impairment.',
        warnings: 'Always prescribe with a proton pump inhibitor (PPI) for gastric protection in patients with a history of ulcer disease.',
        contraindications: 'Active peptic ulcer, gastrointestinal bleeding, severe renal or hepatic failure, coronary artery bypass surgery.'
    },
    {
        name: 'Amoxicillin 250 mg (Tablet / Capsule)',
        class: 'Penicillin Antibiotic',
        indications: 'Mild to moderate respiratory tract infections, otitis media, dental infections, UTI.',
        dosageAdult: '250 mg to 500 mg orally every 8 hours, or 500 mg to 875 mg every 12 hours.',
        dosagePed: '20 to 45 mg/kg/day orally in divided doses every 8 to 12 hours.',
        sideEffects: 'Diarrhea, nausea, skin rash (maculopapular), hypersensitivity reactions, oral candidiasis.',
        warnings: 'Inquire about history of penicillin allergy. Watch for signs of anaphylaxis on first dose.',
        contraindications: 'Hypersensitivity to penicillins or beta-lactam antibiotics.'
    },
    {
        name: 'Doxycycline 100 mg (Tablet)',
        class: 'Tetracycline Antibiotic',
        indications: 'Scrub typhus, malaria prophylaxis, atypical pneumonia, acne vulgaris, cholera, chlamydial infections.',
        dosageAdult: '100 mg orally twice daily (BD) after food with a full glass of water.',
        dosagePed: 'Contraindicated in children < 8 years due to permanent tooth staining and bone growth deceleration.',
        sideEffects: 'Photosensitivity, esophageal ulceration (if taken lying down), nausea, diarrhea.',
        warnings: 'Advise patient to sit upright for at least 30 minutes after taking and avoid direct sun exposure.',
        contraindications: 'Hypersensitivity to tetracyclines, pregnancy, lactation, children < 8 years of age.'
    },
    {
        name: 'Metronidazole 400 mg (Tablet)',
        class: 'Nitroimidazole Antiprotozoal & Antibacterial',
        indications: 'Amoebiasis, giardiasis, trichomoniasis, anaerobic bacterial infections, bacterial vaginosis.',
        dosageAdult: '400 mg (1 tablet) orally every 8 hours (TDS) for 5 to 10 days.',
        dosagePed: '35 to 50 mg/kg/day orally in 3 divided doses for 7-10 days (amoebiasis).',
        sideEffects: 'Metallic taste, anorexia, nausea, dark urine, peripheral neuropathy (with prolonged therapy).',
        warnings: 'Strictly advise patient to avoid alcohol during therapy and for 48 hours after (severe disulfiram-like reaction).',
        contraindications: 'First trimester of pregnancy, active neurological disease, hypersensitivity.'
    },
    {
        name: 'Cotrimoxazole Single Strength (80 mg + 400 mg) (Tablet)',
        class: 'Sulfonamide Combinations (Antibiotic)',
        indications: 'Urinary tract infections, Pneumocystis jirovecii pneumonia (PCP) prophylaxis and treatment, shigellosis.',
        dosageAdult: '1 to 2 tablets orally twice daily (BD). For PCP prophylaxis: 1 tablet daily.',
        dosagePed: '6 to 8 mg/kg/day of Trimethoprim component orally in 2 divided doses.',
        sideEffects: 'Skin rashes (Stevens-Johnson syndrome risk), nausea, vomiting, megaloblastic anemia, hyperkalemia.',
        warnings: 'Maintain adequate fluid intake to prevent crystalluria. Discontinue immediately at first sign of skin rash.',
        contraindications: 'G6PD deficiency, severe renal impairment (CrCl < 15), megaloblastic anemia due to folate deficiency, pregnancy at term.'
    },
    {
        name: 'Famotidine 20 mg (Tablet)',
        class: 'H2-Receptor Antagonist (Antacid)',
        indications: 'Gastroesophageal reflux disease (GERD), peptic ulcer disease, dyspepsia/heartburn.',
        dosageAdult: '20 mg orally twice daily (BD), or 40 mg once daily at bedtime (HS).',
        dosagePed: '0.5 to 1 mg/kg/day orally divided twice daily.',
        sideEffects: 'Headache, dizziness, constipation, diarrhea. Rare: cardiac arrhythmias in renal failure.',
        warnings: 'Dose adjustment required in moderate to severe renal impairment.',
        contraindications: 'Known hypersensitivity to famotidine or other H2-blockers.'
    },
    {
        name: 'Gelusil 400 mg (Tablet - Antacid)',
        class: 'Antacid & Antiflatulent',
        indications: 'Heartburn, hyperacidity, flatulence, gas pain, dyspepsia.',
        dosageAdult: '1 to 2 tablets chewed thoroughly 30 to 60 minutes after meals or at bedtime (PRN).',
        dosagePed: 'Not routinely used. Children: Dose as per physician instructions.',
        sideEffects: 'Mild constipation (due to aluminum) or diarrhea (due to magnesium).',
        warnings: 'Do not take other oral drugs within 2 hours of this antacid as it impairs absorption.',
        contraindications: 'Severe renal failure (risk of hypermagnesemia), hypophosphatemia.'
    },
    {
        name: 'Deriphyllin 100 mg (Tablet)',
        class: 'Xanthine Bronchodilator (Etofylline + Theophylline)',
        indications: 'Reversible airway obstruction, chronic asthma, chronic bronchitis, COPD.',
        dosageAdult: '1 tablet (100 mg) orally 2 to 3 times daily (BD/TDS). Can be adjusted based on clinical response.',
        dosagePed: 'Use with extreme caution. Dosages must be carefully calculated by pediatric weight.',
        sideEffects: 'Palpitations, sinus tachycardia, tremors, insomnia, headache, gastrointestinal irritation.',
        warnings: 'Narrow therapeutic index. Avoid taking excess caffeine or sympathomimetic agents.',
        contraindications: 'Acute myocardial infarction, tachyarrhythmias, hypersensitivity to xanthines.'
    },
    {
        name: 'Salbutamol 2 mg (Tablet)',
        class: 'Selective Beta-2 Adrenergic Agonist (Bronchodilator)',
        indications: 'Bronchospasm in bronchial asthma, chronic bronchitis, and COPD.',
        dosageAdult: '2 mg to 4 mg (1-2 tablets) orally 3 to 4 times daily (TDS/QID).',
        dosagePed: '0.1 mg/kg per dose orally 3 times daily (TDS).',
        sideEffects: 'Skeletal muscle tremors (especially hands), palpitations, tachycardia, hypokalemia, nervousness.',
        warnings: 'Use with caution in patients with hyperthyroidism, cardiovascular disease, or hypertension.',
        contraindications: 'Severe cardiac disease, hypersensitivity to salbutamol.'
    },
    {
        name: 'Chlorpheniramine Maleate 2 mg (Tablet)',
        class: 'First-Generation Antihistamine',
        indications: 'Allergic rhinitis, vasomotor rhinitis, urticaria, angioedema, common cold symptoms.',
        dosageAdult: '2 mg to 4 mg orally 3 to 4 times daily (TDS/QID). Max 24 mg daily.',
        dosagePed: 'Children 2-6 years: 1 mg every 4-6 hours. Children 6-12 years: 2 mg every 4-6 hours.',
        sideEffects: 'Sedation, drowsiness, dry mouth, urinary retention, blurred vision, thickened bronchial secretions.',
        warnings: 'Avoid driving or operating heavy machinery due to prominent sedative side effects.',
        contraindications: 'Narrow-angle glaucoma, prostatic hypertrophy, symptomatic bladder neck obstruction.'
    },
    {
        name: 'Diphenhydramine 25/50 mg (Tablet / Capsule)',
        class: 'First-Generation Antihistamine',
        indications: 'Acute allergic reactions, motion sickness, drug-induced extrapyramidal symptoms (dystonias), insomnia.',
        dosageAdult: '25 mg to 50 mg orally 3 to 4 times daily (TDS/QID) or 50 mg HS for sleep.',
        dosagePed: '5 mg/kg/day orally in 3 to 4 divided doses. Max 300 mg daily.',
        sideEffects: 'Severe drowsiness, dry mouth, blurred vision, urinary retention, paradoxical excitement in children.',
        warnings: 'Marked anticholinergic properties. Avoid alcohol and other CNS depressants.',
        contraindications: 'Newborns/premature infants, lactation, narrow-angle glaucoma.'
    },
    {
        name: 'Cetirizine 10 mg (Tablet)',
        class: 'Second-Generation Antihistamine (Low Sedating)',
        indications: 'Seasonal and perennial allergic rhinitis, chronic idiopathic urticaria, pruritus.',
        dosageAdult: '5 mg to 10 mg orally once daily, preferably in the evening.',
        dosagePed: 'Children 2-5 years: 2.5 mg daily. Children ≥ 6 years: 5 mg to 10 mg once daily.',
        sideEffects: 'Mild drowsiness, fatigue, dry mouth, headache.',
        warnings: 'Adjust dose in renal impairment (eGFR < 50 mL/min). May still cause mild drowsiness.',
        contraindications: 'Hypersensitivity to cetirizine or hydroxyzine.'
    },
    {
        name: 'Levocetirizine 5 mg (Tablet)',
        class: 'Second-Generation Antihistamine (Non-sedating Enantiomer)',
        indications: 'Allergic rhinitis, allergic conjunctivitis, chronic hives/urticaria.',
        dosageAdult: '5 mg orally once daily in the evening.',
        dosagePed: 'Children 6 months to 5 years: 1.25 mg once daily. Children 6-12 years: 2.5 mg once daily.',
        sideEffects: 'Somnolence, fatigue, dry mouth, nasopharyngitis.',
        warnings: 'Contraindicated in end-stage renal disease (CrCl < 10 mL/min).',
        contraindications: 'Severe renal impairment, hypersensitivity.'
    },
    {
        name: 'Promethazine 10/25 mg (Tablet)',
        class: 'Phenothiazine Antihistamine & Antiemetic',
        indications: 'Nausea and vomiting, motion sickness, allergic conditions, preoperative sedation.',
        dosageAdult: '12.5 mg to 25 mg orally 2 to 3 times daily (BD/TDS) or at bedtime.',
        dosagePed: 'Contraindicated in children < 2 years due to risk of fatal respiratory depression.',
        sideEffects: 'Deep sedation, dry mouth, extrapyramidal symptoms, cholestatic jaundice, photosensitivity.',
        warnings: 'May lower seizure threshold. Avoid IV administration (highly irritating to tissue).',
        contraindications: 'Children < 2 years, comatose states, CNS depression.'
    },
    {
        name: 'MVT (Multivitamin) (Tablet)',
        class: 'Vitamin Supplement',
        indications: 'Nutritional deficiencies, prophylaxis during recovery, chronic illness support.',
        dosageAdult: '1 tablet orally once daily with or after a meal.',
        dosagePed: 'Use pediatric drop or syrup formulations (e.g. 2.5 - 5 mL daily).',
        sideEffects: 'Constipation, dark stools (if contains iron), nausea.',
        warnings: 'Do not exceed recommended dosages to avoid hypervitaminosis (especially A and D).',
        contraindications: 'Hypersensitivity to any component.'
    },
    {
        name: 'BCT (Vitamin B-Complex + C) (Tablet)',
        class: 'Water-Soluble Vitamins',
        indications: 'Aphthous ulcers, peripheral neuropathy prophylaxis, supplementation in alcoholism, stress.',
        dosageAdult: '1 to 2 tablets orally once daily.',
        dosagePed: 'Dose as directed by pediatrician.',
        sideEffects: 'Bright yellow urine (due to Riboflavin), flushing (due to Niacin).',
        warnings: 'Vitamins are water-soluble; excess is excreted. safe profile.',
        contraindications: 'Known hypersensitivity.'
    },
    {
        name: 'Mycal (Calcium + Vitamin D3) (Tablet)',
        class: 'Mineral & Vitamin Supplement',
        indications: 'Calcium deficiency, osteoporosis, pregnancy and lactation support, osteomalacia.',
        dosageAdult: '1 tablet (Calcium Carbonate 500 mg + Vit D3 250 IU) orally once or twice daily after meals.',
        dosagePed: 'As directed by physician depending on pediatric skeletal demands.',
        sideEffects: 'Flatulence, constipation, hypercalcemia (with massive doses).',
        warnings: 'Monitor serum calcium levels in patients with chronic kidney disease.',
        contraindications: 'Hypercalcemia, hypercalciuria, calcium renal calculi.'
    },
    {
        name: 'Biofol-Z (Iron + Folic Acid) (Tablet)',
        class: 'Hematinic & Vitamin Supplement',
        indications: 'Iron deficiency anemia, prenatal prophylaxis during pregnancy.',
        dosageAdult: '1 tablet (Elemental Iron 80 mg + Folic Acid 0.5 mg) orally once daily on an empty stomach.',
        dosagePed: 'Use pediatric drops or syrup. Calculation based on elemental iron required (3-6 mg/kg/day).',
        sideEffects: 'Dark stools, epigastric pain, metallic taste, nausea, constipation, diarrhea.',
        warnings: 'Iron absorption is enhanced by Vitamin C and decreased by tea, milk, or antacids.',
        contraindications: 'Hemochromatosis, active peptic ulcer, repeat blood transfusions.'
    },
    {
        name: 'Paracetamol 125 mg/5 mL (Syrup)',
        class: 'Pediatric Analgesic & Antipyretic',
        indications: 'Pain, fever in infants and children.',
        dosageAdult: 'Not applicable (use tablets).',
        dosagePed: '10 to 15 mg/kg per dose orally every 4 to 6 hours. (e.g. for a 10kg child, dose is 150mg = 6 mL).',
        sideEffects: 'Minimal side effects at therapeutic doses. Hepatotoxicity in overdose.',
        warnings: 'Always use a syringe or calibrated measuring cup. Keep out of reach of children.',
        contraindications: 'Severe liver disease.'
    },
    {
        name: 'Zendril Syrup (Syrup)',
        class: 'Antihistamine, Antitussive & Expectorant',
        indications: 'Cough relief, allergic cough, congestion, symptomatic common cold.',
        dosageAdult: '5 mL to 10 mL orally 3 to 4 times daily (TDS/QID).',
        dosagePed: 'Children 2-6 years: 2.5 mL TDS. Children 6-12 years: 5 mL TDS.',
        sideEffects: 'Drowsiness, dry mouth, blurred vision, thick mucus.',
        warnings: 'Contains Diphenhydramine. Will cause significant somnolence.',
        contraindications: 'Children < 2 years, narrow-angle glaucoma.'
    },
    {
        name: 'Albendazole 200 mg/5 mL (Syrup)',
        class: 'Anthelmintic (De-worming)',
        indications: 'Ascariasis (roundworm), hookworm, enterobiasis (pinworm), trichuriasis (whipworm).',
        dosageAdult: 'Use 400 mg tablet (single dose).',
        dosagePed: 'Children 12-24 months: 200 mg (5 mL) as a single oral dose. Children > 2 years: 400 mg (10 mL) as a single oral dose. Repeat in 2 weeks for pinworm.',
        sideEffects: 'Abdominal pain, headache, nausea, temporary alopecia.',
        warnings: 'Shake bottle well before use. Can be taken with fatty food to improve systemic absorption in tissue infections.',
        contraindications: 'Known hypersensitivity. Avoid in pregnancy.'
    },
    {
        name: 'Ciprofloxacin Eye/Ear Drops 0.3% w/v (Drops)',
        class: 'Fluoroquinolone Antibiotic (Local)',
        indications: 'Bacterial conjunctivitis, corneal ulcers (eye); Otitis externa, chronic suppurative otitis media (CSOM) (ear).',
        dosageAdult: 'Eye: 1 to 2 drops every 2 to 4 hours. Ear: 3 to 4 drops into the affected ear canal 3 to 4 times daily.',
        dosagePed: 'Same as adult for children over 1 year of age.',
        sideEffects: 'Local burning, stinging, white crystalline precipitate on corneal surface (eye), local itching (ear).',
        warnings: 'Avoid touching dropper tip to any surface to prevent contamination.',
        contraindications: 'Viral or fungal infections of the eye/ear, hypersensitivity.'
    },
    {
        name: 'Gentamicin Eye/Ear Drops 0.3% w/v (Drops)',
        class: 'Aminoglycoside Antibiotic (Local)',
        indications: 'Superficial ocular infections, external ear infections.',
        dosageAdult: 'Eye: 1 to 2 drops every 4 hours. Ear: 3 to 4 drops 3 to 4 times daily.',
        dosagePed: 'Consult specialist. Avoid in neonates.',
        sideEffects: 'Ocular irritation, burning sensation. Ototoxicity risk if tympanic membrane is perforated (ear).',
        warnings: 'Do NOT use as ear drops if the eardrum (tympanic membrane) is perforated due to risk of inner ear deafness.',
        contraindications: 'Perforated tympanic membrane, hypersensitivity.'
    },
    {
        name: 'ORS Powder (Oral Rehydration Salts)',
        class: 'Electrolyte Replenisher',
        indications: 'Dehydration secondary to acute diarrhea, cholera, vomiting, or excessive sweating.',
        dosageAdult: 'Drink liberally after every loose stool. Dissolve 1 sachet (20.5g WHO formula) in 1 Litre of clean water.',
        dosagePed: 'Give small, frequent sips after each liquid stool. (approx. 50-100 mL for infants; 100-200 mL for children).',
        sideEffects: 'Vomiting if given too rapidly.',
        warnings: 'Use reconstituted solution within 24 hours. Do NOT boil the prepared solution.',
        contraindications: 'Severe dehydration requiring IV resuscitation, intestinal obstruction, intractable vomiting.'
    },
    {
        name: 'Paracetamol Injection 75 mg/mL (Injection)',
        class: 'Analgesic & Antipyretic (Parenteral)',
        indications: 'Management of acute moderate-to-severe pain, rapid reduction of high fever when oral route is unavailable.',
        dosageAdult: '150 mg to 300 mg (2 mL - 4 mL) by deep intramuscular (IM) injection. Or slow IV infusion.',
        dosagePed: '7.5 to 15 mg/kg per dose. Typically given via slow IV infusion (maximum 7.5 mg/kg per dose in neonates).',
        sideEffects: 'Injection site pain, flushing, hypotension (if IV given too rapidly), liver enzyme elevation.',
        warnings: 'Must be injected deep IM in gluteal region. Avoid accidental IV bolus push (infuse over 15 mins).',
        contraindications: 'Severe hepatic impairment, active hepatic disease.'
    },
    {
        name: 'Pheniramine 22.75 mg/mL (Injection)',
        class: 'First-Generation Antihistamine (Parenteral)',
        indications: 'Acute allergic drug reactions, urticaria, angioedema, anaphylaxis adjunct.',
        dosageAdult: '22.75 mg (1 ampoule / 1 mL) to 45.5 mg (2 mL) intramuscular (IM) or slow intravenous (IV) injection.',
        dosagePed: '0.5 mg/kg per dose slowly IM.',
        sideEffects: 'Marked drowsiness, dry mouth, urinary retention, blurred vision, tachycardia.',
        warnings: 'Can cause coordination impairment. Advise patient not to stand up rapidly post-injection.',
        contraindications: 'Premature infants and neonates, acute asthma attack.'
    },
    {
        name: 'Diclofenac 25 mg/mL (Injection)',
        class: 'NSAID (Parenteral)',
        indications: 'Severe renal colic, biliary colic, acute post-operative pain, acute musculoskeletal pain.',
        dosageAdult: '75 mg (3 mL) deep intramuscular (IM) injection. (Under strict guidelines, can be infused IV diluted).',
        dosagePed: 'Contraindicated in children.',
        sideEffects: 'Local injection site pain, sterile abscess, gastric pain, renal dysfunction, bleeding.',
        warnings: 'Must be given deep IM in the upper outer quadrant of the gluteus maximus to avoid sciatic nerve damage.',
        contraindications: 'Active GI bleed, hypovolemia, severe renal impairment, history of aspirin-induced asthma.'
    },
    {
        name: 'Dicyclomine 10 mg/mL (Injection)',
        class: 'Antispasmodic (Anticholinergic)',
        indications: 'Severe smooth muscle spasm, renal colic, biliary colic, intestinal colic.',
        dosageAdult: '10 mg to 20 mg (1-2 mL) by intramuscular (IM) injection only. Maximum 80 mg daily.',
        dosagePed: 'Contraindicated in infants < 6 months of age.',
        sideEffects: 'Dry mouth, blurred vision, tachycardia, urinary retention, constipation, dizziness.',
        warnings: 'For INTRAMUSCULAR (IM) use only. Do NOT administer intravenously (causes hemolysis).',
        contraindications: 'Myasthenia gravis, severe ulcerative colitis, glaucoma, reflux esophagitis.'
    },
    {
        name: 'Ranitidine 25 mg/mL (Injection)',
        class: 'H2-Receptor Antagonist (Parenteral)',
        indications: 'Stress ulcer prophylaxis in ICU, active upper GI bleeding, severe acid reflux.',
        dosageAdult: '50 mg (2 mL) IV or IM every 6 to 8 hours. IV can be given as bolus over 5 mins or infusion.',
        dosagePed: '1 mg/kg per dose IV every 6-8 hours.',
        sideEffects: 'Headache, local pain, transient confusion in elderly patients.',
        warnings: 'Rapid IV injection may cause bradycardia and arrhythmias.',
        contraindications: 'Hypersensitivity to ranitidine.'
    },
    {
        name: 'Etofylline + Theophylline Injection (Deriphyllin) (84.7 mg + 25.3 mg/mL)',
        class: 'Xanthine Bronchodilator (Parenteral)',
        indications: 'Acute bronchospasm, status asthmaticus, acute exacerbation of COPD.',
        dosageAdult: '2 mL (1 ampoule) slow intravenous (IV) or deep IM injection. Infuse slowly over 5-10 minutes.',
        dosagePed: 'Use with extreme caution under strict pediatric supervision only.',
        sideEffects: 'Tachycardia, palpitations, cardiac arrhythmias, severe hypotension, nausea, vomiting, seizures.',
        warnings: 'Rapid IV push can cause sudden cardiac arrest. Always dilute in 5% Dextrose/NS and run slowly.',
        contraindications: 'Coronary artery disease, severe hyperthyroidism, active cardiac tachyarrhythmias.'
    },
    {
        name: 'Dexamethasone 4 mg/mL (Injection)',
        class: 'Parenteral Corticosteroid (Potent)',
        indications: 'Cerebral edema, anaphylactic shock, acute croup, severe asthma/COPD, inflammatory conditions.',
        dosageAdult: '4 mg to 20 mg (1 to 5 mL) IV or IM daily in divided doses.',
        dosagePed: '0.1 to 0.6 mg/kg/day IV or IM divided every 6 hours.',
        sideEffects: 'Hyperglycemia, acute psychosis, hypertension, hypokalemia, fluid retention.',
        warnings: 'Monitor capillary blood glucose (CBG). Can cause severe perineal burning if pushed IV rapidly.',
        contraindications: 'Systemic fungal infections, active viral infections without treatment.'
    },
    {
        name: 'Vitamin B Complex Injection (Injection)',
        class: 'Water-Soluble Vitamins (Parenteral)',
        indications: 'Severe B-vitamin deficiencies, Wernicke-Korsakoff syndrome, peripheral neuropathy, post-op support.',
        dosageAdult: '1 mL to 2 mL IM or slow IV (often diluted in 500 mL normal saline/dextrose infusion) daily.',
        dosagePed: 'As directed by physician.',
        sideEffects: 'Pain at injection site, warmth, anaphylaxis (rare, with rapid IV push).',
        warnings: 'Administer slowly if using IV route to prevent warmth flushing and hypotension.',
        contraindications: 'Hypersensitivity to any of the B-vitamins.'
    },
    {
        name: 'Tetanus Toxoid (TT) Injection (0.5 mL) (Injection)',
        class: 'Active Immunizing Agent (Vaccine)',
        indications: 'Prevention of tetanus post-injury (wound prophylaxis), routine active immunization.',
        dosageAdult: '0.5 mL deep intramuscular (IM) injection in the deltoid muscle.',
        dosagePed: 'Same as adult (0.5 mL IM).',
        sideEffects: 'Local redness, pain, swelling at injection site, mild fever, body aches.',
        warnings: 'Do NOT inject subcutaneously or intravenously. Shake syringe well before use.',
        contraindications: 'Severe allergic reaction to a previous dose of tetanus toxoid.'
    },
    {
        name: 'Vitamin B12 Injection (1000 mcg/mL) (Injection)',
        class: 'Cobalamin Supplement (Parenteral)',
        indications: 'Pernicious anemia, severe Vitamin B12 deficiency neuropathy, macrocytic anemia.',
        dosageAdult: '1000 mcg (1 mL) intramuscular (IM) daily for 1 week, then weekly for 1 month, then monthly for life.',
        dosagePed: '0.2 mcg/kg for 2 days followed by therapeutic evaluation.',
        sideEffects: 'Mild transient diarrhea, itching, hypokalemia (during early treatment of severe anemia).',
        warnings: 'Monitor potassium levels during initiation of treatment for megaloblastic anemia.',
        contraindications: 'Leber\'s hereditary optic neuropathy.'
    },
    {
        name: 'Metoclopramide Injection 5 mg/mL (Injection)',
        class: 'Prokinetic & Antiemetic (Parenteral)',
        indications: 'Severe nausea and vomiting, diabetic gastroparesis, facilitation of small bowel intubation.',
        dosageAdult: '10 mg (2 mL) slow IV (over 1-2 mins) or IM every 8 hours (TDS).',
        dosagePed: '0.1 mg to 0.15 mg/kg per dose slow IV. (Avoid in children < 1 year).',
        sideEffects: 'Extrapyramidal symptoms (dystonic reactions, muscle spasms of face/neck), drowsiness, restlessness.',
        warnings: 'Extrapyramidal reactions are common in children and young adults; treat with IV Pheniramine or Promethazine.',
        contraindications: 'Pheochromocytoma, gastrointestinal hemorrhage, mechanical obstruction or perforation.'
    },
    {
        name: 'Amlodipine 5 mg (Tablet)',
        class: 'Calcium Channel Blocker (Antihypertensive)',
        indications: 'Essential hypertension, chronic stable angina.',
        dosageAdult: '5 mg orally once daily. Maximum 10 mg once daily.',
        dosagePed: '2.5 mg to 5 mg once daily in children 6 to 17 years.',
        sideEffects: 'Ankle edema, flushing, palpitations, headache, dizziness.',
        warnings: 'May cause symptomatic hypotension. Titrate slowly in hepatic impairment.',
        contraindications: 'Severe hypotension, cardiogenic shock.'
    },
    {
        name: 'Metformin 500 mg (Tablet)',
        class: 'Biguanide Oral Hypoglycemic',
        indications: 'Type 2 Diabetes Mellitus.',
        dosageAdult: '500 mg orally once or twice daily with meals. Maximum 2500 mg daily.',
        dosagePed: '500 mg daily in children ≥ 10 years.',
        sideEffects: 'Abdominal pain, metallic taste, lactic acidosis (rare).',
        warnings: 'Hold before contrast imaging. Monitor renal function (contraindicated if eGFR < 30).',
        contraindications: 'Renal failure, metabolic acidosis.'
    },
    {
        name: 'Pantoprazole 40 mg (Tablet)',
        class: 'Proton Pump Inhibitor (PPI)',
        indications: 'GERD, peptic ulcer disease, NSAID protection.',
        dosageAdult: '40 mg orally once daily 30 minutes before breakfast.',
        dosagePed: '20 mg to 40 mg daily in children ≥ 5 years.',
        sideEffects: 'Diarrhea, headache, hypomagnesemia (long-term).',
        warnings: 'Increases risk of osteoporotic fractures and C. diff diarrhea on prolonged usage.',
        contraindications: 'Known hypersensitivity.'
    },
    {
        name: 'Furosemide 40 mg (Tablet)',
        class: 'Loop Diuretic',
        indications: 'Congestive heart failure edema, hepatic cirrhosis ascites, renal edema.',
        dosageAdult: '20 mg to 80 mg orally once daily. Can be adjusted based on fluid charts.',
        dosagePed: '1 to 2 mg/kg per dose orally. Max 6 mg/kg/day.',
        sideEffects: 'Dehydration, hypokalemia, hyponatremia, ototoxicity.',
        warnings: 'Monitor serum electrolytes, fluid intake/output, and blood pressure regularly.',
        contraindications: 'Anuria, severe hypokalemia, hepatic coma.'
    },
    {
        name: 'Aspirin 75/150 mg (Tablet)',
        class: 'Antiplatelet',
        indications: 'Secondary prevention of acute coronary syndrome, ischemic stroke.',
        dosageAdult: '75 mg to 150 mg orally once daily. Loading in acute MI: 325 mg chewed.',
        dosagePed: 'Contraindicated in children due to Reye\'s Syndrome risk.',
        sideEffects: 'Gastric ulcers, tinnitus, bleeding, dyspepsia.',
        warnings: 'Stop 7 days prior to surgery. Monitor coagulation profile.',
        contraindications: 'Active bleeding disorders, bleeding peptic ulcers, childhood viral infection.'
    }
];

const ECG_LIBRARY_DATA = [
    { title: "Acute Anterior Wall STEMI", waveType: "st-elevation", criteria: "ST-elevation ≥ 2mm in V1-V4. Reciprocal ST-depression in II, III, aVF. Occurs due to Left Anterior Descending (LAD) coronary artery occlusion." },
    { title: "Hyperkalemia ECG Progression", waveType: "peaked-t", criteria: "1. Tall peaked T waves (early), 2. Prolonged PR interval & flat P wave, 3. Wide QRS blending into a Sine wave (pre-arrest)." },
    { title: "Pulmonary Embolism (S1Q3T3)", waveType: "s1q3t3", criteria: "Deep S wave in Lead I, Q wave in Lead III, and T-wave inversion in Lead III. Sign of acute cor pulmonale / right heart strain." },
    { title: "Atrial Fibrillation (AF)", waveType: "irregular", criteria: "Irregularly irregular rhythm (unequal R-R intervals), absence of distinct P waves (replaced by fine fibrillatory waves), narrow QRS complexes." }
];

// ==========================================================================
// 2. STATE MANAGEMENT (LocalStorage Engine)
// ==========================================================================

let appState = {
    profile: {
        name: 'Dr. Aditya',
        activeRotation: 'Community Medicine',
        startDate: '2026-03-01',
        endDate: '2027-02-28',
        googleClientId: ''
    },
    rotations: [],
    procedures: [],
    cases: [],
    tasks: [],
    duties: [],
    wellnessLogs: []
};

function loadState() {
    const saved = localStorage.getItem('medintern_state');
    if (saved) {
        try {
            appState = JSON.parse(saved);
            if (!appState.wellnessLogs) appState.wellnessLogs = [];
            if (!appState.profile.googleClientId) appState.profile.googleClientId = '';
        } catch (e) {
            console.error("Error parsing stored state, resetting.", e);
            resetStateToDefault();
        }
    } else {
        resetStateToDefault();
    }
}

function saveState() {
    localStorage.setItem('medintern_state', JSON.stringify(appState));
}

function resetStateToDefault() {
    appState.profile = {
        name: 'Dr. Aditya',
        activeRotation: 'Community Medicine',
        startDate: '2026-03-01',
        endDate: '2027-02-28',
        googleClientId: ''
    };
    appState.rotations = JSON.parse(JSON.stringify(DEFAULT_ROTATIONS));
    appState.procedures = JSON.parse(JSON.stringify(DEFAULT_PROCEDURES));
    appState.cases = [];
    appState.tasks = [
        { id: 't1', ward: 'Ward 3A', bed: 'Bed 4', desc: 'Secure consent for pleural fluid aspiration', priority: 'high', completed: false },
        { id: 't2', ward: 'ICU', bed: 'Bed 2', desc: 'Collect morning ABG sample and analyze', priority: 'high', completed: false },
        { id: 't3', ward: 'Female Medicine', bed: 'Bed 15', desc: 'Check potassium reports and inform PG', priority: 'medium', completed: false },
        { id: 't4', ward: 'Emergency Room', bed: 'Bed 7', desc: 'Perform wound dressing post-suturing', priority: 'medium', completed: false }
    ];
    appState.duties = [
        { id: 'd1', date: '2026-07-05', posting: 'Casualty', type: 'Night', ward: 'Casualty Trauma Bay', notes: 'Admissions shift. Be ready for trauma call. Keep atropine loaded.' }
    ];
    appState.timerActive = false;
    appState.timerStartTime = 0;
    appState.wellnessLogs = [];
    saveState();
}

// ==========================================================================
// 3. NAVIGATION ROUTER & THEME ENGINE
// ==========================================================================

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const tabPanes = document.querySelectorAll('.tab-pane');
    const tabTitle = document.getElementById('currentTabTitle');
    const sidebar = document.getElementById('sidebar');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const tabId = item.getAttribute('data-tab');
            
            // Update nav item active states
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Update tab panes visibility
            tabPanes.forEach(pane => pane.classList.remove('active'));
            const activePane = document.getElementById(tabId);
            if (activePane) activePane.classList.add('active');

            // Set Title
            tabTitle.textContent = item.querySelector('span').textContent;

            // Close sidebar on mobile
            sidebar.classList.remove('open');

        });
    });

    // Support for inline anchors that link to specific tabs (e.g. "View Scheduler")
    const hashLinks = document.querySelectorAll('a[href^="#"]');
    hashLinks.forEach(link => {
        if (link.classList.contains('nav-item')) return;
        link.addEventListener('click', (e) => {
            const targetHash = link.getAttribute('href');
            if (targetHash) {
                const targetTabId = targetHash.replace('#', '');
                const matchingNavItem = document.querySelector(`.nav-item[data-tab="${targetTabId}"]`);
                if (matchingNavItem) {
                    e.preventDefault();
                    matchingNavItem.click();
                }
            }
        });
    });

    // Mobile Hamburger Toggle
    const menuToggle = document.getElementById('menuToggleBtn');
    const closeSidebar = document.getElementById('closeSidebarBtn');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.add('open');
        });
    }

    if (closeSidebar) {
        closeSidebar.addEventListener('click', () => {
            sidebar.classList.remove('open');
        });
    }
}

function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const sunIcon = document.querySelector('.theme-icon-sun');
    const moonIcon = document.querySelector('.theme-icon-moon');

    // Default: Check local storage or match media
    const prefersLight = localStorage.getItem('theme_preference') === 'light';
    if (prefersLight) {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    }

    themeToggle.addEventListener('click', () => {
        if (document.body.classList.contains('light-theme')) {
            document.body.classList.remove('light-theme');
            document.body.classList.add('dark-theme');
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
            localStorage.setItem('theme_preference', 'dark');
        } else {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
            localStorage.setItem('theme_preference', 'light');
        }
    });

    // Update Topbar Date
    const dateBadge = document.getElementById('currentDateBadge');
    if (dateBadge) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        dateBadge.textContent = new Date().toLocaleDateString('en-US', options);
    }
}

// ==========================================================================
// 4. SUB-TAB VIEW CONTROLLER
// ==========================================================================

function initSubTabs() {
    const subTabButtons = document.querySelectorAll('.sub-tab-btn');
    
    subTabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-subtab');
            const parentSection = btn.closest('.tab-pane');
            
            // Set buttons active state in the current scope
            parentSection.querySelectorAll('.sub-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Set panels active state
            parentSection.querySelectorAll('.sub-tab-pane').forEach(pane => pane.classList.remove('active'));
            const activePane = document.getElementById(targetId);
            if (activePane) activePane.classList.add('active');

        });
    });
}

// ==========================================================================
// 5. PROFILE & DASHBOARD OVERVIEW ENGINE
// ==========================================================================

function initProfileModal() {
    const editBtn = document.getElementById('editProfileBtn');
    const modal = document.getElementById('profileModal');
    const closeBtn = document.getElementById('closeProfileModalBtn');
    const form = document.getElementById('profileForm');

    editBtn.addEventListener('click', () => {
        document.getElementById('profName').value = appState.profile.name;
        document.getElementById('profActiveRot').value = appState.profile.activeRotation;
        document.getElementById('profStartDate').value = appState.profile.startDate;
        document.getElementById('profEndDate').value = appState.profile.endDate;
        document.getElementById('googleClientId').value = appState.profile.googleClientId || '';
        modal.classList.remove('hidden');
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        appState.profile.name = document.getElementById('profName').value;
        appState.profile.activeRotation = document.getElementById('profActiveRot').value;
        appState.profile.startDate = document.getElementById('profStartDate').value;
        appState.profile.endDate = document.getElementById('profEndDate').value;
        appState.profile.googleClientId = document.getElementById('googleClientId').value.trim();
        
        // Auto update active rotations status array
        appState.rotations.forEach(rot => {
            if (rot.name === appState.profile.activeRotation || rot.id === appState.profile.activeRotation.toLowerCase()) {
                rot.status = 'active';
            }
        });

        saveState();
        modal.classList.add('hidden');
        renderDashboard();
        renderRotations();
    });
}

function renderDashboard() {
    // 1. Welcome Profile Display
    document.getElementById('profileNameDisplay').textContent = appState.profile.name;
    document.getElementById('profileRotationDisplay').textContent = appState.profile.activeRotation;
    document.getElementById('welcomeGreeting').textContent = `Welcome back, ${appState.profile.name}`;
    
    // Initials calculation
    const names = appState.profile.name.replace('Dr. ', '').split(' ');
    let initials = 'DR';
    if (names.length > 0 && names[0]) {
        initials = names[0][0].toUpperCase();
        if (names.length > 1 && names[1]) {
            initials += names[1][0].toUpperCase();
        }
    }
    document.getElementById('profileInitials').textContent = initials;

    // 2. Stats
    // Active Rotation details
    const activeRot = appState.rotations.find(r => r.status === 'active') || { name: 'None', completed: 0, duration: 0 };
    document.getElementById('dashActiveRotation').textContent = activeRot.name;
    document.getElementById('dashRotationDays').textContent = `Day ${activeRot.completed} of ${activeRot.duration}`;
    
    // Total logged cases
    document.getElementById('dashTotalCases').textContent = appState.cases.length;

    // Internship progression calculate
    let totalPlannedDays = 0;
    let totalCompletedDays = 0;
    appState.rotations.forEach(r => {
        totalPlannedDays += r.duration;
        totalCompletedDays += r.completed;
    });
    const pct = totalPlannedDays > 0 ? Math.round((totalCompletedDays / totalPlannedDays) * 100) : 0;
    document.getElementById('dashInternProgressPct').textContent = `${pct}%`;
    document.getElementById('dashInternProgressBar').style.width = `${pct}%`;



    // 3. Render Widgets
    renderTodayDutyWidget();
    renderWardChecklistWidget();
}

function renderTodayDutyWidget() {
    const container = document.getElementById('dashDutyWidget');
    if (!container) return;

    // Find shift for today
    const todayStr = new Date().toISOString().split('T')[0];
    const todayShift = appState.duties.find(d => d.date === todayStr);

    if (todayShift) {
        container.innerHTML = `
            <div class="p-4 rounded bg-cyan-soft border-glow-cyan">
                <div class="flex justify-between align-center mb-2">
                    <span class="roster-tag roster-${todayShift.type.toLowerCase().replace('-', '')}">${todayShift.type} Shift</span>
                    <strong class="text-cyan">${todayShift.posting} Posting</strong>
                </div>
                <h4 class="mb-2">📍 Location: ${todayShift.ward}</h4>
                <p class="text-secondary font-size-sm">${todayShift.notes || 'No handovers recorded.'}</p>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div class="empty-state text-center py-4">
                <p class="text-muted">No duty shifts scheduled for today.</p>
                <button class="btn btn-sm btn-accent mt-3" id="quickAddDutyBtn">Schedule Shift</button>
            </div>
        `;
        document.getElementById('quickAddDutyBtn').addEventListener('click', () => {
            document.querySelector('.nav-item[data-tab="duty-scheduler"]').click();
        });
    }
}

function renderWardChecklistWidget() {
    const container = document.getElementById('dashWardChecklist');
    if (!container) return;

    const highPriorityTasks = appState.tasks.filter(t => !t.completed).slice(0, 3);

    if (highPriorityTasks.length === 0) {
        container.innerHTML = `<p class="text-muted text-center py-4">All clear! No pending ward jobs.</p>`;
        return;
    }

    container.innerHTML = highPriorityTasks.map(task => `
        <div class="checklist-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
            <div class="checkbox-custom" onclick="toggleTaskCompletion('${task.id}')"></div>
            <div class="checklist-content">
                <p class="checklist-text">${task.desc}</p>
                <div class="checklist-meta">
                    <span class="checklist-tag tag-ward">${task.ward}</span>
                    <span class="checklist-tag tag-bed">${task.bed}</span>
                    <span class="checklist-tag tag-${task.priority}">${task.priority}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Duty Shift timer logic
function initDutyTimer() {
    const timerBtn = document.getElementById('toggleDutyTimerBtn');
    const display = document.getElementById('dutyTimerDisplay');

    timerBtn.addEventListener('click', () => {
        if (!appState.timerActive) {
            appState.timerActive = true;
            appState.timerStartTime = Date.now();
            timerBtn.textContent = 'End Shift';
            timerBtn.classList.remove('btn-accent');
            timerBtn.classList.add('btn-outline-cyan');
            
            appState.timerIntervalId = setInterval(updateTimerDisplay, 1000);
            showNotification("Shift Started", "Clinical duty timer is running.", "info");
        } else {
            // End Timer
            appState.timerActive = false;
            clearInterval(appState.timerIntervalId);
            timerBtn.textContent = 'Start Shift';
            timerBtn.classList.remove('btn-outline-cyan');
            timerBtn.classList.add('btn-accent');
            display.textContent = '00:00:00';
            showNotification("Shift Ended", "Logged hours successfully.", "info");
        }
        saveState();
    });

    // Resume timer if active in storage
    if (appState.timerActive && appState.timerStartTime > 0) {
        timerBtn.textContent = 'End Shift';
        timerBtn.classList.remove('btn-accent');
        timerBtn.classList.add('btn-outline-cyan');
        appState.timerIntervalId = setInterval(updateTimerDisplay, 1000);
    }
}

function updateTimerDisplay() {
    const display = document.getElementById('dutyTimerDisplay');
    const elapsedMs = Date.now() - appState.timerStartTime;
    
    const secs = Math.floor((elapsedMs / 1000) % 60);
    const mins = Math.floor((elapsedMs / (1000 * 60)) % 60);
    const hrs = Math.floor((elapsedMs / (1000 * 60 * 60)) % 24);
    
    display.textContent = 
        `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// ==========================================================================
// 6. ROTATION & PROCEDURE LOGIC
// ==========================================================================

function renderRotations() {
    const container = document.getElementById('rotationsContainer');
    if (!container) return;

    container.innerHTML = appState.rotations.map(rot => {
        const percent = Math.round((rot.completed / rot.duration) * 100);
        const isActive = rot.status === 'active';
        return `
            <div class="rotation-card ${isActive ? 'active' : ''}">
                <div class="rotation-card-header">
                    <span class="rotation-name">${rot.name}</span>
                    <span class="rotation-badge badge-${rot.status}">${rot.status}</span>
                </div>
                <div class="rotation-duration">Duration: ${rot.duration} Days</div>
                <div class="progress-bar-container">
                    <div class="progress-bar bg-cyan" style="width: ${percent}%;"></div>
                </div>
                <div class="rotation-controls">
                    <span class="days-counter">Day ${rot.completed} / ${rot.duration}</span>
                    <div class="flex gap-2">
                        <button class="btn btn-sm btn-outline-cyan" onclick="updateRotationDays('${rot.id}', -1)" ${rot.completed <= 0 ? 'disabled' : ''}>-</button>
                        <button class="btn btn-sm btn-cyan" onclick="updateRotationDays('${rot.id}', 1)" ${rot.completed >= rot.duration ? 'disabled' : ''}>+</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

window.updateRotationDays = function(rotId, increment) {
    const rot = appState.rotations.find(r => r.id === rotId);
    if (rot) {
        rot.completed = Math.min(rot.duration, Math.max(0, rot.completed + increment));
        if (rot.completed === rot.duration) {
            rot.status = 'completed';
        } else if (rot.completed > 0) {
            rot.status = 'active';
        } else {
            rot.status = 'upcoming';
        }
        saveState();
        renderRotations();
        renderDashboard();
    }
};

function renderProcedures() {
    const tbody = document.getElementById('proceduresTableBody');
    if (!tbody) return;

    tbody.innerHTML = appState.procedures.map((proc, index) => {
        const totalDone = proc.observed + proc.assisted + proc.performed;
        const isTargetReached = totalDone >= proc.target;
        return `
            <tr>
                <td style="font-weight: 600;">${proc.name}</td>
                <td class="text-center">
                    <div class="flex justify-center align-center gap-2">
                        <span>${proc.observed}</span>
                        <button class="btn btn-sm btn-outline-cyan" style="padding: 2px 6px;" onclick="updateProcedureCounter(${index}, 'observed', 1)">+</button>
                    </div>
                </td>
                <td class="text-center">
                    <div class="flex justify-center align-center gap-2">
                        <span>${proc.assisted}</span>
                        <button class="btn btn-sm btn-outline-cyan" style="padding: 2px 6px;" onclick="updateProcedureCounter(${index}, 'assisted', 1)">+</button>
                    </div>
                </td>
                <td class="text-center">
                    <div class="flex justify-center align-center gap-2">
                        <span>${proc.performed}</span>
                        <button class="btn btn-sm btn-outline-cyan" style="padding: 2px 6px;" onclick="updateProcedureCounter(${index}, 'performed', 1)">+</button>
                    </div>
                </td>
                <td>${totalDone} / ${proc.target}</td>
                <td>
                    <span class="status-badge ${isTargetReached ? 'status-done' : 'status-pending'}">
                        ${isTargetReached ? 'Completed' : 'Pending'}
                    </span>
                </td>
            </tr>
        `;
    }).join('');
}

window.updateProcedureCounter = function(index, type, increment) {
    if (appState.procedures[index]) {
        appState.procedures[index][type] += increment;
        saveState();
        renderProcedures();
    }
};

document.getElementById('resetRotationsBtn').addEventListener('click', () => {
    if(confirm("Are you sure you want to reset rotation postings progress?")) {
        appState.rotations = JSON.parse(JSON.stringify(DEFAULT_ROTATIONS));
        saveState();
        renderRotations();
        renderDashboard();
    }
});

document.getElementById('resetProceduresBtn').addEventListener('click', () => {
    if(confirm("Are you sure you want to reset all procedure counters to default?")) {
        appState.procedures = JSON.parse(JSON.stringify(DEFAULT_PROCEDURES));
        saveState();
        renderProcedures();
    }
});

// ==========================================================================
// 7. DIGITAL CASE LOGGER LOGBOOK
// ==========================================================================

function initCaseLogger() {
    const form = document.getElementById('logCaseForm');
    const tableBody = document.getElementById('casesHistoryBody');
    const searchInput = document.getElementById('searchCases');
    const deptFilter = document.getElementById('filterDept');

    // Date pre-set to today
    document.getElementById('caseDate').value = new Date().toISOString().split('T')[0];

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const newCase = {
            id: 'c_' + Date.now(),
            date: document.getElementById('caseDate').value,
            dept: document.getElementById('caseDept').value,
            caseId: document.getElementById('caseId').value,
            age: document.getElementById('caseAge').value,
            gender: document.getElementById('caseGender').value,
            complaints: document.getElementById('caseComplaints').value,
            diagnosis: document.getElementById('caseDiagnosis').value,
            learning: document.getElementById('caseLearning').value,
            procedures: document.getElementById('caseProcedures').value
        };

        appState.cases.unshift(newCase);
        saveState();
        form.reset();
        document.getElementById('caseDate').value = new Date().toISOString().split('T')[0];

        renderCasesList();
        renderDashboard();
    });

    searchInput.addEventListener('input', renderCasesList);
    deptFilter.addEventListener('change', renderCasesList);

    // Initial render
    renderCasesList();
}

function renderCasesList() {
    const tbody = document.getElementById('casesHistoryBody');
    const query = document.getElementById('searchCases').value.toLowerCase();
    const filter = document.getElementById('filterDept').value;
    
    if (!tbody) return;

    let filtered = appState.cases;

    // Filter by Dept
    if (filter !== 'All') {
        filtered = filtered.filter(c => c.dept.toLowerCase().includes(filter.toLowerCase()));
    }

    // Filter by search terms
    if (query) {
        filtered = filtered.filter(c => 
            c.diagnosis.toLowerCase().includes(query) ||
            c.complaints.toLowerCase().includes(query) ||
            c.caseId.toLowerCase().includes(query) ||
            c.learning.toLowerCase().includes(query)
        );
    }

    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center py-6 text-muted">
                    No clinical cases logged yet matching filter criteria.
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = filtered.map(c => `
        <tr>
            <td>${c.date}</td>
            <td style="font-weight:600;">${c.caseId}</td>
            <td><span class="status-badge status-done">${c.dept}</span></td>
            <td>${c.age}y / ${c.gender}</td>
            <td style="font-weight:600;" class="text-cyan">${c.diagnosis}</td>
            <td>
                <button class="btn btn-sm btn-outline-cyan" onclick="viewCaseDetail('${c.id}')">View Details</button>
                <button class="btn btn-sm btn-outline-rose" style="padding:4px 8px; margin-left:5px;" onclick="deleteCaseLog('${c.id}')">✕</button>
            </td>
        </tr>
    `).join('');
}

window.viewCaseDetail = function(caseId) {
    const c = appState.cases.find(item => item.id === caseId);
    if (!c) return;

    alert(`
=== CASE REPORT DETAILS ===
Date: ${c.date} | Department: ${c.dept}
Patient ID: ${c.caseId} | Demographics: ${c.age} Yrs / ${c.gender}
----------------------------------------
Presenting Complaints:
${c.complaints}

Final Diagnosis:
${c.diagnosis}

Key Learning Points:
${c.learning}

Procedures Conducted:
${c.procedures || 'None'}
==========================
    `);
};

window.deleteCaseLog = function(caseId) {
    if (confirm("Delete this case entry from your logbook?")) {
        appState.cases = appState.cases.filter(c => c.id !== caseId);
        saveState();
        renderCasesList();
        renderDashboard();
    }
};

document.getElementById('exportLogbookBtn').addEventListener('click', () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appState.cases, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", `MEDINTERN_Logbook_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
});

document.getElementById('printLogbookBtn').addEventListener('click', () => {
    window.print();
});

// ==========================================================================
// 8. DRUG FORMULARY SEARCH DIRECTORY
// ==========================================================================

function initFormulary() {
    const searchInput = document.getElementById('formularySearchInput');
    
    searchInput.addEventListener('input', () => {
        renderFormularyList(searchInput.value);
    });

    renderFormularyList();
}

function renderFormularyList(searchQuery = '') {
    const dirList = document.getElementById('drugDirectoryList');
    if (!dirList) return;

    let filtered = DRUG_FORMULARY;
    if (searchQuery) {
        const q = searchQuery.toLowerCase();
        filtered = DRUG_FORMULARY.filter(d => 
            d.name.toLowerCase().includes(q) || 
            d.class.toLowerCase().includes(q) ||
            d.indications.toLowerCase().includes(q)
        );
    }

    if (filtered.length === 0) {
        dirList.innerHTML = `<p class="text-muted p-4">No drugs matching search terms.</p>`;
        return;
    }

    dirList.innerHTML = filtered.map((drug, index) => `
        <button class="list-group-item" onclick="selectFormularyDrug(${index})">
            <strong class="block">${drug.name}</strong>
            <span class="subtext block mt-1">${drug.class}</span>
        </button>
    `).join('');

    // Pre-select first drug if list isn't empty
    if (filtered.length > 0) {
        selectFormularyDrug(0);
    }
}

window.selectFormularyDrug = function(index) {
    const drug = DRUG_FORMULARY[index];
    const container = document.getElementById('drugDetailContainer');
    if (!container || !drug) return;

    // Highlights list selection
    const items = document.querySelectorAll('#drugDirectoryList .list-group-item');
    items.forEach((item, idx) => {
        if (idx === index) item.classList.add('active');
        else item.classList.remove('active');
    });

    container.innerHTML = `
        <div class="drug-details-card animate-fadeIn">
            <div class="flex justify-between align-center mb-4">
                <div>
                    <h3 class="text-cyan" style="font-size: 1.5rem; font-weight: 700;">${drug.name}</h3>
                    <span class="tag bg-cyan-soft text-cyan font-weight-bold" style="padding: 4px 10px; border-radius:4px; font-size:0.8rem; margin-top:5px; display:inline-block;">${drug.class}</span>
                </div>
            </div>
            
            <div class="flex flex-column gap-4">
                <div class="detail-row">
                    <span class="detail-label">Indications</span>
                    <div class="detail-value">${drug.indications}</div>
                </div>

                <div class="grid-layout cols-2">
                    <div class="detail-row bg-slate-soft p-3 rounded">
                        <span class="detail-label text-cyan">Adult Dosage</span>
                        <div class="detail-value">${drug.dosageAdult}</div>
                    </div>
                    <div class="detail-row bg-slate-soft p-3 rounded">
                        <span class="detail-label text-violet">Pediatric Dosage</span>
                        <div class="detail-value">${drug.dosagePed}</div>
                    </div>
                </div>

                <div class="detail-row">
                    <span class="detail-label" style="color: var(--rose);">Contraindications</span>
                    <div class="detail-value text-rose" style="font-weight: 500; font-size: 0.88rem;">${drug.contraindications}</div>
                </div>

                <div class="detail-row border-top-slate pt-3">
                    <span class="detail-label">Key Side Effects</span>
                    <div class="detail-value text-muted">${drug.sideEffects}</div>
                </div>

                <div class="detail-row">
                    <span class="detail-label">Warnings / Precautions</span>
                    <div class="detail-value text-muted">${drug.warnings}</div>
                </div>
            </div>
        </div>
    `;
};

// ==========================================================================
// 9. MEDICAL CALCULATORS ENGINES
// ==========================================================================

function initCalculators() {
    // 1. GCS Score
    const gcsInputs = document.querySelectorAll('#gcs-calc select');
    gcsInputs.forEach(input => input.addEventListener('change', calculateGcs));
    calculateGcs();

    // 2. APGAR Score
    const apgarInputs = document.querySelectorAll('#apgar-calc select');
    apgarInputs.forEach(input => input.addEventListener('change', calculateApgar));
    calculateApgar();

    // 3. ABG Interpreter
    const interpretBtn = document.getElementById('interpretAbgBtn');
    if (interpretBtn) {
        interpretBtn.addEventListener('click', calculateAbg);
    }

    // 4. Pediatric Dosage Calculator
    const pedWeightInput = document.getElementById('pedWeight');
    const pedDrugSelect = document.getElementById('pedDrugSelect');
    pedWeightInput.addEventListener('input', calculatePedDose);
    pedDrugSelect.addEventListener('change', calculatePedDose);
    calculatePedDose();

    // 5. IV Drip Rate
    const ivVolume = document.getElementById('ivVolume');
    const ivTime = document.getElementById('ivTime');
    const ivDropFactor = document.getElementById('ivDropFactor');
    [ivVolume, ivTime, ivDropFactor].forEach(input => input.addEventListener('input', calculateIvRate));
    [ivVolume, ivTime, ivDropFactor].forEach(input => input.addEventListener('change', calculateIvRate));
    calculateIvRate();
}

function calculateGcs() {
    const e = parseInt(document.getElementById('gcsEye').value);
    const v = parseInt(document.getElementById('gcsVerbal').value);
    const m = parseInt(document.getElementById('gcsMotor').value);
    const total = e + v + m;

    let severity = '';
    let explanation = '';
    let classColor = 'bg-cyan';

    if (total >= 13) {
        severity = 'Mild Brain Injury / Normal';
        explanation = 'Patient is awake, alert, oriented and responds appropriately.';
        classColor = 'bg-emerald';
    } else if (total >= 9 && total <= 12) {
        severity = 'Moderate Brain Injury';
        explanation = 'Significant lethargy or confusion, commands performed sluggishly. Monitor closely.';
        classColor = 'bg-gold';
    } else {
        severity = 'Severe Injury (Comatose)';
        explanation = 'Requires urgent airway protection (Intubate if GCS ≤ 8). Contact neurology STAT.';
        classColor = 'bg-rose';
    }

    const badge = document.getElementById('gcsSeverityDisplay');
    badge.textContent = severity;
    badge.className = `score-severity-tag text-dark ${classColor}`;

    document.getElementById('gcsResultScore').textContent = `E${e} V${v} M${m} = ${total}`;
    document.getElementById('gcsInterpretationText').textContent = explanation;
}

function calculateApgar() {
    const appearance = parseInt(document.getElementById('apgarAppearance').value);
    const pulse = parseInt(document.getElementById('apgarPulse').value);
    const grimace = parseInt(document.getElementById('apgarGrimace').value);
    const activity = parseInt(document.getElementById('apgarActivity').value);
    const respiration = parseInt(document.getElementById('apgarRespiration').value);
    
    const total = appearance + pulse + grimace + activity + respiration;

    let status = '';
    let classColor = 'bg-cyan';
    let notes = '';

    if (total >= 7) {
        status = 'Normal / Excellent';
        classColor = 'bg-emerald';
        notes = 'Vigorous neonate. Provide routine post-natal care.';
    } else if (total >= 4 && total <= 6) {
        status = 'Moderately Depressed';
        classColor = 'bg-gold';
        notes = 'Requires tactile stimulation, suctioning, and supplemental oxygen.';
    } else {
        status = 'Severely Depressed (Emergency)';
        classColor = 'bg-rose';
        notes = 'Requires immediate active resuscitation (Positive Pressure Ventilation, chest compressions).';
    }

    const badge = document.getElementById('apgarSeverityDisplay');
    badge.textContent = status;
    badge.className = `score-severity-tag text-dark ${classColor}`;

    document.getElementById('apgarResultScore').textContent = `${total} / 10`;
    document.getElementById('apgarInterpretationText').textContent = notes;
}

function calculateAbg() {
    const pH = parseFloat(document.getElementById('abgPh').value);
    const pCO2 = parseFloat(document.getElementById('abgPco2').value);
    const HCO3 = parseFloat(document.getElementById('abgHco3').value);

    if (isNaN(pH) || isNaN(pCO2) || isNaN(HCO3)) {
        alert("Please enter valid ABG levels.");
        return;
    }

    let reportTitle = '';
    let explanation = '';
    
    let phState = pH < 7.35 ? 'Acidosis' : (pH > 7.45 ? 'Alkalosis' : 'Normal');
    let pco2State = pCO2 > 45 ? 'Acidic' : (pCO2 < 35 ? 'Alkaline' : 'Normal');
    let hco3State = HCO3 < 22 ? 'Acidic' : (HCO3 > 26 ? 'Alkaline' : 'Normal');

    // Tags
    updateTag('abgPhTag', `pH: ${phState}`, phState === 'Normal' ? 'bg-cyan-soft' : 'bg-rose-soft');
    updateTag('abgpCo2Tag', `pCO2: ${pCO2} mmHg`, pco2State === 'Normal' ? 'bg-cyan-soft' : 'bg-rose-soft');
    updateTag('abgHco3Tag', `HCO3: ${HCO3} mEq/L`, hco3State === 'Normal' ? 'bg-cyan-soft' : 'bg-rose-soft');

    if (phState === 'Normal') {
        if (pco2State === 'Normal' && hco3State === 'Normal') {
            reportTitle = 'Normal Acid-Base Balance';
            explanation = 'ABG values lie within physiological reference ranges.';
        } else {
            // Mixed compensations or normal pH with deviations
            reportTitle = 'Fully Compensated State';
            if (pco2State === 'Acidic' && hco3State === 'Alkaline') {
                reportTitle = 'Fully Compensated Respiratory Acidosis';
                explanation = 'pH is normal but pCO2 is high. Elevated kidneys bicarbonate levels have fully buffered the acidemia.';
            } else if (pco2State === 'Alkaline' && hco3State === 'Acidic') {
                reportTitle = 'Fully Compensated Respiratory Alkalosis';
                explanation = 'pH is normal but pCO2 is low. Kidneys have compensated by dumping bicarbonate.';
            }
        }
    } else if (phState === 'Acidosis') {
        if (pco2State === 'Acidic' && hco3State !== 'Acidic') {
            if (hco3State === 'Alkaline') {
                reportTitle = 'Partially Compensated Respiratory Acidosis';
                explanation = 'High pCO2 causes acidosis. Elevated HCO3- shows the renal compensation is active but has not brought pH to normal.';
            } else {
                reportTitle = 'Uncompensated Respiratory Acidosis';
                explanation = 'High pCO2 causes acidosis. HCO3- is normal, meaning renal buffer compensation has not started.';
            }
        } else if (hco3State === 'Acidic' && pco2State !== 'Acidic') {
            if (pco2State === 'Alkaline') {
                reportTitle = 'Partially Compensated Metabolic Acidosis';
                explanation = 'Low HCO3- causes acidosis. Hyperventilation causing low pCO2 shows respiratory compensation is active but incomplete.';
            } else {
                reportTitle = 'Uncompensated Metabolic Acidosis';
                explanation = 'Low HCO3- causes metabolic acidosis. Check Anion Gap.';
            }
        } else if (pco2State === 'Acidic' && hco3State === 'Acidic') {
            reportTitle = 'Mixed Respiratory & Metabolic Acidosis';
            explanation = 'Both high carbon dioxide and low bicarbonate are actively contributing to severe acidemia. Critical emergency.';
        }
    } else if (phState === 'Alkalosis') {
        if (pco2State === 'Alkaline' && hco3State !== 'Alkaline') {
            if (hco3State === 'Acidic') {
                reportTitle = 'Partially Compensated Respiratory Alkalosis';
                explanation = 'Low pCO2 causes alkalosis. Low HCO3- indicates kidneys are compensating by discarding buffer.';
            } else {
                reportTitle = 'Uncompensated Respiratory Alkalosis';
                explanation = 'Hyperventilation is dropping pCO2 causing alkalemia. Renal system has not compensated.';
            }
        } else if (hco3State === 'Alkaline' && pco2State !== 'Alkaline') {
            if (pco2State === 'Acidic') {
                reportTitle = 'Partially Compensated Metabolic Alkalosis';
                explanation = 'High HCO3- is causing alkalosis. Hypoventilation raising pCO2 shows respiratory buffer attempt.';
            } else {
                reportTitle = 'Uncompensated Metabolic Alkalosis';
                explanation = 'Loss of acids (e.g. severe vomiting) is raising bicarbonate. Normal carbon dioxide.';
            }
        } else if (pco2State === 'Alkaline' && hco3State === 'Alkaline') {
            reportTitle = 'Mixed Respiratory & Metabolic Alkalosis';
            explanation = 'Dual processes causing severe alkalemia. High HCO3- combined with hyperventilation/hypocapnia.';
        }
    }

    document.getElementById('abgInterpretationTitle').textContent = reportTitle;
    document.getElementById('abgExplanationText').textContent = explanation;
}

function updateTag(elementId, text, className) {
    const el = document.getElementById(elementId);
    if(el) {
        el.textContent = text;
        el.className = `tag ${className}`;
    }
}

function calculatePedDose() {
    const wt = parseFloat(document.getElementById('pedWeight').value);
    const drugFormula = document.getElementById('pedDrugSelect').value;

    if (isNaN(wt) || wt <= 0) {
        document.getElementById('pedResultMg').textContent = '0 mg';
        document.getElementById('pedResultMl').textContent = '0 mL';
        return;
    }

    let mgPerKg = 15; // default paracetamol
    let concentrationMg = 120;
    let concentrationMl = 5;
    let drugName = 'Paracetamol';

    if (drugFormula === 'paracetamol_120') {
        mgPerKg = 15; concentrationMg = 120; concentrationMl = 5;
        document.getElementById('pedDrugFormulaDoseInfo').textContent = 'Formula: Paracetamol (15 mg/kg per dose). Strength: 120mg in 5mL.';
    } else if (drugFormula === 'paracetamol_250') {
        mgPerKg = 15; concentrationMg = 250; concentrationMl = 5;
        document.getElementById('pedDrugFormulaDoseInfo').textContent = 'Formula: Paracetamol (15 mg/kg per dose). Strength: 250mg in 5mL.';
    } else if (drugFormula === 'ibuprofen_100') {
        mgPerKg = 10; concentrationMg = 100; concentrationMl = 5;
        document.getElementById('pedDrugFormulaDoseInfo').textContent = 'Formula: Ibuprofen (10 mg/kg per dose). Strength: 100mg in 5mL.';
    } else if (drugFormula === 'amoxicillin_125') {
        mgPerKg = 25; concentrationMg = 125; concentrationMl = 5;
        document.getElementById('pedDrugFormulaDoseInfo').textContent = 'Formula: Amoxicillin (25 mg/kg per dose for standard pneumonia). Strength: 125mg in 5mL.';
    } else if (drugFormula === 'amoxicillin_250') {
        mgPerKg = 25; concentrationMg = 250; concentrationMl = 5;
        document.getElementById('pedDrugFormulaDoseInfo').textContent = 'Formula: Amoxicillin (25 mg/kg per dose). Strength: 250mg in 5mL.';
    }

    const targetMg = Math.round(wt * mgPerKg);
    const targetMl = parseFloat(((targetMg / concentrationMg) * concentrationMl).toFixed(2));

    document.getElementById('pedResultMg').textContent = `${targetMg} mg`;
    document.getElementById('pedResultMl').textContent = `${targetMl} mL`;
}

function calculateIvRate() {
    const vol = parseFloat(document.getElementById('ivVolume').value);
    const hours = parseFloat(document.getElementById('ivTime').value);
    const dropFactor = parseInt(document.getElementById('ivDropFactor').value);

    if (isNaN(vol) || isNaN(hours) || hours <= 0 || vol <= 0) {
        document.getElementById('ivDripRate').textContent = '0 gtt/min';
        document.getElementById('ivFlowRate').textContent = '0 mL/hr';
        return;
    }

    const flowRateMlHr = parseFloat((vol / hours).toFixed(1));
    const dripRateGttMin = Math.round((vol * dropFactor) / (hours * 60));

    document.getElementById('ivDripRate').textContent = `${dripRateGttMin} gtt/min`;
    document.getElementById('ivFlowRate').textContent = `${flowRateMlHr} mL/hr`;
}

// ==========================================================================
// 10. ECG DIAGNOSTIC ASSISTANT
// ==========================================================================

function initEcgAssistant() {
    // Axis deviation radiogroup actions
    const axisRadios = document.querySelectorAll('input[name="leadIDeflection"], input[name="leadaVFDeflection"]');
    axisRadios.forEach(radio => {
        radio.addEventListener('change', calculateEcgAxis);
    });
    calculateEcgAxis();

    // ECG step interpreter form
    const interpretBtn = document.getElementById('submitEcgInterpBtn');
    if (interpretBtn) {
        interpretBtn.addEventListener('click', interpretEcgFlow);
    }

    // ECG Library cards
    renderEcgLibrary();
}

function calculateEcgAxis() {
    const leadI = document.querySelector('input[name="leadIDeflection"]:checked').value;
    const aVF = document.querySelector('input[name="leadaVFDeflection"]:checked').value;
    
    const arrow = document.getElementById('axisDialArrow');
    const title = document.getElementById('ecgAxisTitle');
    const etiol = document.getElementById('ecgAxisEtiologies');

    arrow.className = 'dial-arrow'; // reset

    if (leadI === 'positive' && aVF === 'positive') {
        arrow.classList.add('normal');
        title.textContent = 'Normal Axis (-30° to +90°)';
        title.className = 'score-severity-tag text-dark bg-emerald';
        etiol.textContent = 'Normal clinical finding. Seen in healthy adults and athletic individuals.';
    } else if (leadI === 'positive' && aVF === 'negative') {
        arrow.classList.add('lad');
        title.textContent = 'Left Axis Deviation (LAD) (<-30°)';
        title.className = 'score-severity-tag text-white bg-violet';
        etiol.textContent = 'Associated with: Left Ventricular Hypertrophy (LVH), Left Anterior Hemiblock, obesity, or pregnancy.';
    } else if (leadI === 'negative' && aVF === 'positive') {
        arrow.classList.add('rad');
        title.textContent = 'Right Axis Deviation (RAD) (>+90°)';
        title.className = 'score-severity-tag text-white bg-gold';
        etiol.textContent = 'Associated with: Right Ventricular Hypertrophy (RVH), Left Posterior Hemiblock, Pulmonic Embolism, tall thin build.';
    } else {
        arrow.classList.add('extreme');
        title.textContent = 'Extreme Axis Deviation (-90° to 180°)';
        title.className = 'score-severity-tag text-white bg-rose';
        etiol.textContent = 'Severe abnormality. Seen in Ventricular Tachycardia (VT), hyperkalemia, or severe congenital dextrocardia.';
    }
}

function interpretEcgFlow() {
    const rate = document.getElementById('ecgRate').value;
    const rhythm = document.getElementById('ecgRhythm').value;
    const qrs = document.getElementById('ecgQrsWidth').value;
    const st = document.getElementById('ecgStSegment').value;
    const t = document.getElementById('ecgTWaves').value;

    const resultBox = document.getElementById('ecgReportResultBox');

    let reportHtml = '';
    let findings = [];
    let isEmergency = false;

    // Build findings checklist
    if (rate === 'tachy') findings.push('Tachycardia');
    else if (rate === 'brady') findings.push('Bradycardia');

    if (rhythm === 'irregular_irreg') {
        findings.push('Irregularly irregular rhythm (suspicious of Atrial Fibrillation)');
    }

    if (qrs === 'wide') {
        findings.push('Prolonged QRS complex (Bundle Branch Block or ventricular source)');
    }

    let primaryDiag = 'Nonspecific ECG findings';
    let recommendations = 'Correlate clinically with cardiac enzyme reports (Troponin I/T) and patient vitals.';

    if (st.includes('elevation')) {
        isEmergency = true;
        if (st === 'elevation_ant') {
            primaryDiag = 'ACUTE ANTERIOR WALL STEMI';
            recommendations = 'EMERGENCY! Occlusion of Left Anterior Descending (LAD). Load Dual Antiplatelets (Aspirin + Clopidogrel), statins, arrange urgent Coronary Angiography (Primary PCI) / thrombolysis immediately.';
        } else if (st === 'elevation_inf') {
            primaryDiag = 'ACUTE INFERIOR WALL STEMI';
            recommendations = 'EMERGENCY! Occlusion of Right Coronary Artery (RCA). Load DAPT. Avoid nitroglycerin if right ventricular infarct is suspected (perform V4R lead check). Hydrate patient.';
        } else if (st === 'elevation_lat') {
            primaryDiag = 'ACUTE LATERAL WALL STEMI';
            recommendations = 'EMERGENCY! Occlusion of Left Circumflex (LCx) or diagonal branch. Load antiplatelets. Call Cardiology.';
        }
    } else if (st === 'diffuse_elevation') {
        primaryDiag = 'Acute Pericarditis';
        recommendations = 'Check for friction rub on auscultation. Treat with NSAIDs (e.g. Ibuprofen/Indomethacin) and Colchicine. Monitor for signs of cardiac tamponade.';
    } else if (st === 'depression') {
        primaryDiag = 'Myocardial Ischemia / NSTEMI';
        recommendations = 'Correlate with Serial Troponin assays. Load antiplatelets, start heparin/enoxaparin if troponins positive, plan early invasive strategy.';
    }

    if (t === 'peaked') {
        findings.push('Hyperacute tall peaked T waves');
        if (!st.includes('elevation')) {
            primaryDiag = 'Suspected Hyperkalemia';
            recommendations = 'Urgent Serum Potassium check. Get IV Calcium Gluconate (10 mL of 10% solution over 5 mins) to stabilize cardiac membrane if K+ > 6.0 mEq/L or ECG worsens.';
        }
    }

    resultBox.innerHTML = `
        <div class="${isEmergency ? 'text-rose' : 'text-gradient-cyan'}" style="font-size: 1.4rem; font-weight: 700; margin: 15px 0;">
            ${primaryDiag}
        </div>
        <div class="mb-4 text-secondary text-left">
            <strong>Key ECG Findings:</strong>
            <ul style="padding-left:20px; margin-top:5px;">
                ${findings.map(f => `<li>${f}</li>`).join('')}
                <li>ST Segment: ${st.replace('elevation_', 'ST Elevation ').replace('depression', 'ST Depression/T-wave inversion')}</li>
            </ul>
        </div>
        <p class="p-3 rounded text-left" style="background-color: ${isEmergency ? 'var(--rose-soft)' : 'var(--bg-slate-soft)'}; color: ${isEmergency ? 'var(--rose)' : 'var(--text-primary)'}; font-weight:500;">
            <strong>Immediate Action plan:</strong><br>${recommendations}
        </p>
    `;
}

function renderEcgLibrary() {
    const container = document.getElementById('ecgLibraryGrid');
    if (!container) return;

    container.innerHTML = ECG_LIBRARY_DATA.map(ecg => `
        <div class="pearl-card">
            <span class="pearl-subject">${ecg.waveType.toUpperCase()} Pattern</span>
            <h4 class="pearl-title text-cyan">${ecg.title}</h4>
            <p class="text-secondary" style="font-size:0.82rem;">${ecg.criteria}</p>
            <div class="pearl-answer mt-2">Diagnostic Key Pattern</div>
        </div>
    `).join('');
}

// ==========================================================================
// 11. PRESCRIPTION MAKER ENGINE
// ==========================================================================

const RX_TEMPLATES = {
    bronchitis: {
        diagnosis: "Acute Bronchitis",
        complaints: "Dry, hacking cough x 4 days, low-grade fever x 2 days, chest discomfort",
        advice: "1. Steam inhalation twice daily.\n2. Warm saline gargles.\n3. Keep hydrated; drink warm water.\n4. Avoid cold foods/beverages.\n5. Review in OPD if breathlessness develops.",
        medications: [
            { drugName: "Tab. Paracetamol 500 mg", route: "Oral", freq: "BD", dur: "3 Days", inst: "SOS for fever" },
            { drugName: "Syr. Zendril (Cough Linctus)", route: "Oral", freq: "TDS", dur: "5 Days", inst: "10 mL after meals" },
            { drugName: "Tab. Azithromycin 500 mg", route: "Oral", freq: "OD", dur: "3 Days", inst: "1 hour before food" }
        ]
    },
    ge: {
        diagnosis: "Acute Gastroenteritis",
        complaints: "Loose watery stools x 6 episodes since morning, nausea, colicky abdominal pain",
        advice: "1. Sip ORS solution continuously (1 liter prepared solution over the day).\n2. Light diet (curd rice, banana, boiled potatoes).\n3. Strictly avoid dairy, oily, and spicy foods.\n4. Hand hygiene prior to meals.\n5. Review immediately if severe vomiting or low urine output.",
        medications: [
            { drugName: "ORS Powder", route: "Oral", freq: "PRN", dur: "3 Days", inst: "1 sachet dissolved in 1L clean water" },
            { drugName: "Tab. Ofloxacin 200 mg + Ornidazole 500 mg", route: "Oral", freq: "BD", dur: "5 Days", inst: "After meals" },
            { drugName: "Tab. Dicyclomine 10 mg", route: "Oral", freq: "TDS", dur: "3 Days", inst: "SOS for abdominal colic" },
            { drugName: "Tab. Racecadotril 100 mg", route: "Oral", freq: "TDS", dur: "3 Days", inst: "Before food" }
        ]
    },
    uti: {
        diagnosis: "Uncomplicated Urinary Tract Infection",
        complaints: "Burning micturition, increased urinary frequency x 2 days, suprapubic pain",
        advice: "1. Drink 3-4 liters of water daily.\n2. Do not hold urine; empty bladder regularly.\n3. Maintain perineal hygiene.\n4. Review with Urine Culture report in 3 days.",
        medications: [
            { drugName: "Tab. Nitrofurantoin 100 mg (SR)", route: "Oral", freq: "BD", dur: "5 Days", inst: "With meals/milk" },
            { drugName: "Syr. Disodium Hydrogen Citrate", route: "Oral", freq: "TDS", dur: "5 Days", inst: "2 tsp in a glass of water" },
            { drugName: "Tab. Paracetamol 500 mg", route: "Oral", freq: "TDS", dur: "3 Days", inst: "SOS for pain" }
        ]
    },
    gerd: {
        diagnosis: "GERD / Dyspepsia",
        complaints: "Heartburn, retrosternal burning pain after meals, sour eructations x 1 week",
        advice: "1. Do not lie down immediately after meals (wait at least 2 hours).\n2. Avoid caffeine, chocolate, citrus juices, and spicy foods.\n3. Small, frequent meals instead of heavy dinners.\n4. Elevate head end of bed by 6 inches.",
        medications: [
            { drugName: "Tab. Pantoprazole 40 mg", route: "Oral", freq: "OD", dur: "14 Days", inst: "30 mins before breakfast" },
            { drugName: "Tab. Domperidone 10 mg", route: "Oral", freq: "TDS", dur: "10 Days", inst: "15 mins before meals" },
            { drugName: "Gelusil Antacid Liquid", route: "Oral", freq: "TDS", dur: "7 Days", inst: "2 tsp 1 hour after meals" }
        ]
    },
    hypertension: {
        diagnosis: "Essential Hypertension (Stage I)",
        complaints: "Mild headache occasionally, asymptomatic elevation of blood pressure on routine screening",
        advice: "1. Low sodium diet (<5g salt per day).\n2. Regular aerobic exercise (brisk walk 30 mins/day).\n3. Avoid smoking and alcohol.\n4. Maintain a daily blood pressure log twice a week.\n5. Review in OPD in 2 weeks.",
        medications: [
            { drugName: "Tab. Amlodipine 5 mg", route: "Oral", freq: "OD", dur: "30 Days", inst: "Morning after food" }
        ]
    },
    diabetes: {
        diagnosis: "Type 2 Diabetes Mellitus",
        complaints: "Polyuria, polydipsia, fatigue x 2 weeks. HbA1c = 7.4% on screening.",
        advice: "1. Diabetic diet (low carbs, high fiber, zero refined sugars).\n2. Maintain active lifestyle, 30 minutes walks daily.\n3. Daily foot examination for dry skin/cracks.\n4. Check Fasting/Post-Prandial blood glucose weekly.\n5. Review in OPD with fasting profile in 1 month.",
        medications: [
            { drugName: "Tab. Metformin 500 mg (SR)", route: "Oral", freq: "BD", dur: "30 Days", inst: "With breakfast and dinner" }
        ]
    },
    migraine: {
        diagnosis: "Migraine without Aura",
        complaints: "Unilateral, throbbing headache x 24 hours, nausea, photophobia, phonophobia",
        advice: "1. Sleep in a dark, quiet room during acute attacks.\n2. Maintain a headache diary to identify triggers.\n3. Avoid sleep deprivation, skipped meals, and excess caffeine.\n4. Drink plenty of water.",
        medications: [
            { drugName: "Tab. Naproxen 500 mg", route: "Oral", freq: "BD", dur: "5 Days", inst: "SOS for severe headache" },
            { drugName: "Tab. Domperidone 10 mg", route: "Oral", freq: "BD", dur: "5 Days", inst: "Before food (for nausea)" }
        ]
    }
};

let rxMedications = [];

function initRxMaker() {
    const addBtn = document.getElementById('rxAddDrugRowBtn');
    const applyBtn = document.getElementById('applyRxTemplateBtn');
    const formInputs = document.querySelectorAll('#rxForm input, #rxForm textarea, #rxForm select');

    if (applyBtn) {
        applyBtn.addEventListener('click', () => {
            const templateKey = document.getElementById('rxAssistantSelect').value;
            if (!templateKey || !RX_TEMPLATES[templateKey]) {
                alert("Please select a valid template first.");
                return;
            }

            const template = RX_TEMPLATES[templateKey];

            // Auto-fill values
            document.getElementById('rxDiagnosis').value = template.diagnosis;
            document.getElementById('rxComplaints').value = template.complaints;
            document.getElementById('rxAdvice').value = template.advice;

            // Load medications
            rxMedications = JSON.parse(JSON.stringify(template.medications));

            // Sync
            syncRxPreview();
        });
    }

    addBtn.addEventListener('click', () => {
        const drugName = document.getElementById('rxAddDrugName').value;
        const route = document.getElementById('rxAddDrugRoute').value || 'Oral';
        const freq = document.getElementById('rxAddDrugFreq').value;
        const dur = document.getElementById('rxAddDrugDur').value;
        const inst = document.getElementById('rxAddDrugInst').value || 'After food';

        if (!drugName || !dur) {
            alert("Drug Name and Duration are required.");
            return;
        }

        rxMedications.push({ drugName, route, freq, dur, inst });
        
        // Reset inputs
        document.getElementById('rxAddDrugName').value = '';
        document.getElementById('rxAddDrugRoute').value = '';
        document.getElementById('rxAddDrugFreq').value = 'OD';
        document.getElementById('rxAddDrugDur').value = '';
        document.getElementById('rxAddDrugInst').value = '';

        syncRxPreview();
    });

    // Dynamic field update on keyup/change
    formInputs.forEach(input => {
        input.addEventListener('input', syncRxPreview);
        input.addEventListener('change', syncRxPreview);
    });

    document.getElementById('printRxBtn').addEventListener('click', () => {
        window.print();
    });

    document.getElementById('clearRxBtn').addEventListener('click', () => {
        document.getElementById('rxForm').reset();
        rxMedications = [];
        syncRxPreview();
    });

    // Populate mock details initially
    syncRxPreview();
}

function syncRxPreview() {
    document.getElementById('rxPreviewPatName').textContent = document.getElementById('rxPatName').value || 'Ramesh Kumar';
    const age = document.getElementById('rxPatAge').value || '42';
    const sex = document.getElementById('rxPatSex').value || 'Male';
    document.getElementById('rxPreviewPatAgeSex').textContent = `${age} / ${sex}`;
    
    document.getElementById('rxPreviewPatBp').textContent = document.getElementById('rxBp').value || '120/80 mmHg';
    document.getElementById('rxPreviewPatPulse').textContent = (document.getElementById('rxPulse').value || '78') + ' bpm';
    document.getElementById('rxPreviewPatTemp').textContent = (document.getElementById('rxTemp').value || '98.4') + '°F';

    document.getElementById('rxPreviewPatComplaints').textContent = document.getElementById('rxComplaints').value || 'Cough with expectoration, fever x 3 days';
    document.getElementById('rxPreviewPatDiag').textContent = document.getElementById('rxDiagnosis').value || 'Acute Bronchitis';
    document.getElementById('rxPreviewAdvice').textContent = document.getElementById('rxAdvice').value || 'Drink warm fluids, steam inhalation, review in OPD if fever persists.';
    
    // Format Date
    document.getElementById('rxPreviewDate').textContent = new Date().toLocaleDateString('en-GB').replace(/\//g, '-');

    // Medications Table rows
    const tbody = document.getElementById('rxPreviewDrugsBody');
    if (rxMedications.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted py-4">No medications added. Add a drug using the form on the left.</td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = rxMedications.map((med, index) => `
        <tr>
            <td>${index + 1}</td>
            <td style="font-weight:700;">${med.drugName}</td>
            <td><strong>${med.freq}</strong></td>
            <td>${med.route}</td>
            <td>${med.dur}</td>
            <td>${med.inst} <button class="btn-delete-row" style="background:none; border:none; color:var(--rose); margin-left:10px; cursor:pointer; font-weight:bold;" onclick="removeRxDrug(${index})">✕</button></td>
        </tr>
    `).join('');
}

window.removeRxDrug = function(index) {
    rxMedications.splice(index, 1);
    syncRxPreview();
};

// ==========================================================================
// 12. WARD ROUND CHECKLIST LOGIC
// ==========================================================================

function initWardChecklist() {
    const form = document.getElementById('addWardTaskForm');
    const container = document.getElementById('wardChecklistContainer');
    const searchInput = document.getElementById('searchTasks');
    const priorityFilter = document.getElementById('filterPriority');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const newTask = {
            id: 'task_' + Date.now(),
            ward: document.getElementById('taskWard').value,
            bed: document.getElementById('taskBed').value,
            desc: document.getElementById('taskDesc').value,
            priority: document.getElementById('taskPriority').value,
            completed: false
        };

        appState.tasks.push(newTask);
        saveState();
        form.reset();

        renderTasksList();
        renderDashboard();
    });

    searchInput.addEventListener('input', renderTasksList);
    priorityFilter.addEventListener('change', renderTasksList);

    document.getElementById('clearCompletedTasksBtn').addEventListener('click', () => {
        appState.tasks = appState.tasks.filter(t => !t.completed);
        saveState();
        renderTasksList();
        renderDashboard();
    });

    renderTasksList();
}

function renderTasksList() {
    const container = document.getElementById('wardChecklistContainer');
    const query = document.getElementById('searchTasks').value.toLowerCase();
    const priority = document.getElementById('filterPriority').value;

    if (!container) return;

    let filtered = appState.tasks;

    if (priority !== 'All') {
        filtered = filtered.filter(t => t.priority === priority);
    }

    if (query) {
        filtered = filtered.filter(t => 
            t.desc.toLowerCase().includes(query) ||
            t.bed.toLowerCase().includes(query) ||
            t.ward.toLowerCase().includes(query)
        );
    }

    if (filtered.length === 0) {
        container.innerHTML = `<p class="text-center text-muted py-6">No tasks logged in checklist.</p>`;
        return;
    }

    // Sort by priority (high first) and completed status
    filtered.sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        const priorityVal = { high: 3, medium: 2, low: 1 };
        return priorityVal[b.priority] - priorityVal[a.priority];
    });

    container.innerHTML = filtered.map(task => `
        <div class="checklist-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
            <div class="checkbox-custom" onclick="toggleTaskCompletion('${task.id}')"></div>
            <div class="checklist-content">
                <p class="checklist-text">${task.desc}</p>
                <div class="checklist-meta">
                    <span class="checklist-tag tag-ward">${task.ward}</span>
                    <span class="checklist-tag tag-bed">${task.bed}</span>
                    <span class="checklist-tag tag-${task.priority}">${task.priority} Priority</span>
                </div>
            </div>
            <button class="delete-task-btn" onclick="deleteWardTask('${task.id}')" title="Delete Task">
                ✕
            </button>
        </div>
    `).join('');
}

window.toggleTaskCompletion = function(taskId) {
    const task = appState.tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveState();
        renderTasksList();
        renderDashboard();
    }
};

window.deleteWardTask = function(taskId) {
    appState.tasks = appState.tasks.filter(t => t.id !== taskId);
    saveState();
    renderTasksList();
    renderDashboard();
};

// ==========================================================================
// 13. BEDSIDE EMERGENCY PROTOCOLS & CPR TIMER
// ==========================================================================

const BEDSIDE_PROTOCOLS = {
    anaphylaxis: `
        <div class="card-header"><h3 class="card-title text-gradient-rose">Anaphylaxis Emergency Management</h3></div>
        <div class="card-body flex flex-column gap-3">
            <div class="emergency-flow-step step-critical">
                <span class="step-time-badge">Immediate</span>
                <strong>1. SECURE AIRWAY & INJECT EPINEPHRINE (IM)</strong>
                <p class="mt-1">Inject **Adrenaline (1:1000) 0.5 mL IM** in the anterolateral thigh (vastus lateralis) immediately. Do NOT delay.</p>
            </div>
            <div class="emergency-flow-step step-caution">
                <span class="step-time-badge">0-5 Mins</span>
                <strong>2. REMOVE TRIGGER & POSITION PATIENT</strong>
                <p class="mt-1">Stop offending infusion/allergen. Lay patient flat with legs elevated. Provide high-flow oxygen via non-rebreather mask (15 L/min).</p>
            </div>
            <div class="emergency-flow-step">
                <span class="step-time-badge">5-10 Mins</span>
                <strong>3. FLUID RESUSCITATION & REPEAT EPINEPHRINE</strong>
                <p class="mt-1">Establish 2 wide-bore IV lines. Run **1-2 Litres Normal Saline** bolus. If airway swelling or hypotension persists, repeat Epinephrine IM every 5-15 mins.</p>
            </div>
            <div class="emergency-flow-step">
                <span class="step-time-badge">Adjuncts</span>
                <strong>4. SECONDARY MEDICAL AGENTS</strong>
                <p class="mt-1">Give **IV Hydrocortisone 200 mg** + **IV Pheniramine (Antihistamine) 22.75 mg** slowly. Nebulize with Salbutamol if bronchospasm is present.</p>
            </div>
        </div>
    `,
    dka: `
        <div class="card-header"><h3 class="card-title text-gradient-violet">Diabetic Ketoacidosis (DKA) Bedside Protocol</h3></div>
        <div class="card-body flex flex-column gap-3">
            <div class="emergency-flow-step step-critical">
                <span class="step-time-badge">Hour 1</span>
                <strong>1. AGGRESSIVE FLUID RESUSCITATION</strong>
                <p class="mt-1">Start **1 Litre of Normal Saline (0.9% NaCl) over the first hour** to expand intravascular volume.</p>
            </div>
            <div class="emergency-flow-step step-caution">
                <span class="step-time-badge">Hour 2+</span>
                <strong>2. INSULIN THERAPY (ONCE K+ IS ASSURED)</strong>
                <p class="mt-1">Check serum potassium. If K+ > 3.3 mEq/L, start **Regular Insulin Infusion at 0.1 Units/kg/hour** (e.g. 50 units Regular Insulin in 50 mL NS run at 7 mL/hr for a 70kg patient).</p>
            </div>
            <div class="emergency-flow-step">
                <span class="step-time-badge">Ongoing</span>
                <strong>3. POTASSIUM MANAGEMENT GUIDELINES</strong>
                <p class="mt-1">
                    - If K+ < 3.3 mEq/L: Hold insulin, give 20-30 mEq K+ per hour until K+ > 3.3.<br>
                    - If K+ 3.3 - 5.2 mEq/L: Add 20-30 mEq K+ to each litre of IV fluid to maintain serum K+ between 4.0 and 5.0.<br>
                    - If K+ > 5.2 mEq/L: Do not add potassium, monitor levels every 2 hours.
                </p>
            </div>
            <div class="emergency-flow-step">
                <span class="step-time-badge">Rule</span>
                <strong>4. ADD DEXTROSE (D5) WHEN SUGARS < 250 mg/dL</strong>
                <p class="mt-1">Change fluids to **5% Dextrose with 0.45% Saline** and reduce insulin infusion rate to 0.02-0.05 U/kg/hr to avoid cerebral edema.</p>
            </div>
        </div>
    `,
    acls: `
        <div class="card-header"><h3 class="card-title text-gradient-rose">ACLS Cardiac Arrest Management</h3></div>
        <div class="card-body flex flex-column gap-3">
            <div class="emergency-flow-step step-critical">
                <span class="step-time-badge">IMMEDIATE</span>
                <strong>1. START CPR & ATTACH MONITOR/DEFIBRILLATOR</strong>
                <p class="mt-1">Push hard and fast (100-120/min). Give oxygen, attach leads. Minimize compression interruptions.</p>
            </div>
            <div class="emergency-flow-step step-caution">
                <span class="step-time-badge">Rhythm Check</span>
                <strong>2. IDENTIFY RHYTHM TYPE (SHOCKABLE VS NON-SHOCKABLE)</strong>
                <p class="mt-1">
                    - **Shockable (VF / Pulseless VT)**: Deliver 1 shock (200J biphasic). Resume CPR immediately for 2 mins. Give **Adrenaline 1mg IV** every 3-5 mins (after 2nd shock). Give **Amiodarone 300mg IV** (after 3rd shock).<br>
                    - **Non-Shockable (PEA / Asystole)**: Give **Adrenaline 1mg IV** STAT. Resume CPR immediately for 2 mins. Check for reversible causes.
                </p>
            </div>
            <div class="emergency-flow-step">
                <span class="step-time-badge">H's & T's</span>
                <strong>3. REVERSIBLE CAUSES CHECKLIST</strong>
                <p class="mt-1">Hypovolemia, Hypoxia, Hydrogen ion (Acidosis), Hypo-/Hyperkalemia, Hypothermia | Tension pneumothorax, Tamponade (cardiac), Toxins, Thrombosis (pulmonary or coronary).</p>
            </div>
        </div>
    `,
    se: `
        <div class="card-header"><h3 class="card-title text-gradient-gold">Status Epilepticus Stabilization Sequence</h3></div>
        <div class="card-body flex flex-column gap-3">
            <div class="emergency-flow-step step-critical">
                <span class="step-time-badge">0-5 Mins</span>
                <strong>1. AIRWAY & BENZODIAZEPINE (INITIAL PHASE)</strong>
                <p class="mt-1">Support airway, check blood glucose (give D50 if hypoglycemic). Give **IV Lorazepam 4 mg** over 2 mins, or **IV Diazepam 10 mg**.</p>
            </div>
            <div class="emergency-flow-step step-caution">
                <span class="step-time-badge">5-20 Mins</span>
                <strong>2. SECOND-LINE ANTIEPILEPTIC LOADING</strong>
                <p class="mt-1">If seizures persist, load with **IV Levetiracetam (Keppra) 60 mg/kg** (Max 4500mg) OR **IV Sodium Valproate 40 mg/kg** OR **IV Phenytoin 20 mg/kg** slowly.</p>
            </div>
            <div class="emergency-flow-step">
                <span class="step-time-badge">20+ Mins</span>
                <strong>3. REFRACTORY PHASE</strong>
                <p class="mt-1">If seizure continues, intubate patient and start anesthetics: **Propofol infusion** or **Midazolam infusion** under EEG monitoring. Shift to ICU.</p>
            </div>
        </div>
    `,
    asthma: `
        <div class="card-header"><h3 class="card-title text-gradient-emerald">Acute Severe Asthma Pathway</h3></div>
        <div class="card-body flex flex-column gap-3">
            <div class="emergency-flow-step step-critical">
                <span class="step-time-badge">Immediate</span>
                <strong>1. DUAL NEBULIZATION & OXYGENATION</strong>
                <p class="mt-1">Start high-flow oxygen. Nebulize with **Salbutamol (Albuterol) 5 mg** + **Ipratropium Bromide 0.5 mg** back-to-back (up to 3 times in the first hour).</p>
            </div>
            <div class="emergency-flow-step step-caution">
                <span class="step-time-badge">First Hour</span>
                <strong>2. SYSTEMIC CORTICOSTEROIDS</strong>
                <p class="mt-1">Administer **IV Hydrocortisone 100 mg** or **IV Methylprednisolone 40 mg** immediately. Speeds recovery of airway responsiveness.</p>
            </div>
            <div class="emergency-flow-step">
                <span class="step-time-badge">Refractory</span>
                <strong>3. MAGNESIUM SULFATE BOLUS</strong>
                <p class="mt-1">If no response to nebulizers, give **IV Magnesium Sulfate 2 g** infused in 100 mL NS over 20 minutes (relaxes bronchial smooth muscle).</p>
            </div>
        </div>
    `,
    ape: `
        <div class="card-header"><h3 class="card-title text-gradient-rose">Acute Pulmonary Edema (LMNOP Protocol)</h3></div>
        <div class="card-body flex flex-column gap-3">
            <div class="emergency-flow-step step-critical">
                <span class="step-time-badge">Immediate</span>
                <strong>L - LASIX (FUROSEMIDE)</strong>
                <p class="mt-1">Give **IV Furosemide 40 mg to 80 mg** push. Promotes rapid venodilation (immediate) and diuresis (20-30 mins).</p>
            </div>
            <div class="emergency-flow-step step-caution">
                <span class="step-time-badge">Bedside</span>
                <strong>M - MORPHINE & N - NITROGlycerin</strong>
                <p class="mt-1">
                    - **Morphine**: 2-4 mg IV (optional, reduces preload and anxiety, use caution).<br>
                    - **Nitroglycerin**: Sublingual tablet or spray if systolic BP > 100 mmHg. Dilates veins and coronary arteries.
                </p>
            </div>
            <div class="emergency-flow-step">
                <span class="step-time-badge">Position</span>
                <strong>O - OXYGEN (CPAP) & P - POSITIONING</strong>
                <p class="mt-1">
                    - **Oxygen**: Start non-invasive positive pressure ventilation (CPAP/BiPAP) to recruit fluid-filled alveoli.<br>
                    - **Positioning**: Sit the patient upright with legs dangling over the edge of the bed (reduces venous return/preload).
                </p>
            </div>
        </div>
    `
};

function initEmergencyProtocols() {
    const listGroup = document.getElementById('protocolSelectGroup');
    const displayContainer = document.getElementById('protocolDisplayContainer');

    if (!listGroup || !displayContainer) return;

    const buttons = listGroup.querySelectorAll('button');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const protocolKey = btn.getAttribute('data-protocol');
            displayContainer.innerHTML = BEDSIDE_PROTOCOLS[protocolKey] || '<p>No protocol data found.</p>';
            
            // Show/hide CPR Timer box based on protocol
            const timerBox = document.getElementById('aclsTimerBox');
            if (protocolKey === 'acls') {
                timerBox.classList.remove('hidden');
            } else {
                timerBox.classList.add('hidden');
            }
        });
    });

    // Default select
    buttons[0].click();

    // CPR Timer Logic
    initCprTimer();
}

let cprTimerInterval = null;
let cprSecondsLeft = 120;
let cprTimerRunning = false;

function initCprTimer() {
    const startBtn = document.getElementById('startCprTimerBtn');
    const resetBtn = document.getElementById('resetCprTimerBtn');
    const display = document.getElementById('cprTimerDisplay');

    startBtn.addEventListener('click', () => {
        if (!cprTimerRunning) {
            cprTimerRunning = true;
            startBtn.textContent = 'Pause';
            startBtn.classList.remove('btn-cyan');
            startBtn.classList.add('btn-outline-cyan');

            cprTimerInterval = setInterval(() => {
                cprSecondsLeft--;
                
                // Format
                const mins = Math.floor(cprSecondsLeft / 60);
                const secs = cprSecondsLeft % 60;
                display.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

                if (cprSecondsLeft <= 0) {
                    playBeepSound();
                    cprSecondsLeft = 120; // reset to 2 mins
                    showNotification("🚨 CPR Cycle Over!", "Perform rhythm and pulse check immediately!", "critical");
                }
            }, 1000);
        } else {
            cprTimerRunning = false;
            startBtn.textContent = 'Resume';
            startBtn.classList.remove('btn-outline-cyan');
            startBtn.classList.add('btn-cyan');
            clearInterval(cprTimerInterval);
        }
    });

    resetBtn.addEventListener('click', () => {
        clearInterval(cprTimerInterval);
        cprTimerRunning = false;
        cprSecondsLeft = 120;
        display.textContent = '02:00';
        startBtn.textContent = 'Start Cycle';
        startBtn.classList.remove('btn-outline-cyan');
        startBtn.classList.add('btn-cyan');
    });
}

function playBeepSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.type = 'sine';
        oscillator.frequency.value = 880; // High pitched sound
        gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 1.0); // play for 1 sec
    } catch (e) {
        console.warn("AudioContext failed to trigger beep: ", e);
    }
}



// ==========================================================================
// 15. DUTY ROSTER & SCHEDULER
// ==========================================================================

function initDutyScheduler() {
    const form = document.getElementById('addDutyForm');
    const container = document.getElementById('rosterTimelineContainer');

    // Pre-populate date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('dutyDate').value = tomorrow.toISOString().split('T')[0];

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const newDuty = {
            id: 'duty_' + Date.now(),
            date: document.getElementById('dutyDate').value,
            posting: document.getElementById('dutyPosting').value,
            type: document.getElementById('dutyType').value,
            ward: document.getElementById('dutyWard').value,
            notes: document.getElementById('dutyNotes').value
        };

        appState.duties.push(newDuty);
        // Sort by date ascending
        appState.duties.sort((a,b) => new Date(a.date) - new Date(b.date));
        saveState();
        form.reset();

        // Preset date
        document.getElementById('dutyDate').value = tomorrow.toISOString().split('T')[0];

        renderRosterTimeline();
        renderDashboard();
    });

    document.getElementById('clearRosterBtn').addEventListener('click', () => {
        if (confirm("Delete completed or passed duties from database?")) {
            const todayStr = new Date().toISOString().split('T')[0];
            appState.duties = appState.duties.filter(d => d.date >= todayStr);
            saveState();
            renderRosterTimeline();
            renderDashboard();
        }
    });

    renderRosterTimeline();
}

function renderRosterTimeline() {
    const container = document.getElementById('rosterTimelineContainer');
    if (!container) return;

    if (appState.duties.length === 0) {
        container.innerHTML = `<p class="text-center text-muted py-6">No duties scheduled in the Roster.</p>`;
        return;
    }

    container.innerHTML = appState.duties.map((duty, index) => {
        const isToday = duty.date === new Date().toISOString().split('T')[0];
        const typeClass = duty.type.toLowerCase().replace('-', '');
        return `
            <div class="roster-item ${isToday ? 'active' : ''}">
                <div class="roster-item-header">
                    <span class="roster-date text-cyan">${duty.date}</span>
                    <div class="flex gap-2 align-center">
                        <span class="roster-tag roster-${typeClass}">${duty.type}</span>
                        <button class="btn btn-sm btn-outline-rose" style="padding: 2px 6px; font-size: 0.7rem;" onclick="deleteDutyShift('${duty.id}')">✕</button>
                    </div>
                </div>
                <div class="roster-body mt-2">
                    <strong class="block text-primary">${duty.posting} Posting — Unit location: ${duty.ward}</strong>
                    <p class="text-secondary mt-1">${duty.notes || 'No handover points recorded.'}</p>
                </div>
            </div>
        `;
    }).join('');
}

window.deleteDutyShift = function(dutyId) {
    appState.duties = appState.duties.filter(d => d.id !== dutyId);
    saveState();
    renderRosterTimeline();
    renderDashboard();
};

// ==========================================================================
// 17. CLINICAL PROCEDURES BEDSIDE GUIDE ENGINE
// ==========================================================================

const PROCEDURE_GUIDES = [
    {
        name: 'Urinary Catheterisation (Male)',
        indications: 'Acute urinary retention, monitoring urine output in critical illness, neurogenic bladder, perioperative use.',
        contraindications: 'Suspected urethral trauma (e.g. blood at meatus, high-riding prostate, pelvic fracture), severe urethral stricture.',
        equipment: 'Foley catheter (14-16 Fr standard for adults), catheterization kit, sterile drapes and gloves, antiseptic solution (e.g. chlorhexidine or betadine), sterile water syringe (10 mL for balloon inflation), sterile lubricant (with 2% lignocaine gel), collection bag.',
        steps: [
            "Explain procedure, obtain verbal consent, position patient supine with legs flat.",
            "Open sterile kit, don sterile gloves, arrange sterile equipment on drape.",
            "Clean the penis with antiseptic. Hold the penis perpendicular to the body using non-dominant hand (now non-sterile). Clean glans meatus to outward.",
            "Instill 2% lignocaine gel into the urethra using the syringe nozzle. Wait 3-5 minutes for anesthetic and lubricating effect.",
            "Hold penis with gentle traction. Insert lubricated Foley catheter steadily into meatus until urine is seen, then advance *all the way to the catheter hub* to ensure balloon is in the bladder, not the urethra.",
            "Slowly inflate the catheter balloon with 10 mL of sterile water. GENTLY pull back catheter until resistance is felt.",
            "Secure catheter to patient's thigh, attach collection bag below bladder level, clean area, replace foreskin if uncircumcised, document."
        ],
        complications: 'Urethral trauma/laceration, creation of false passage, catheter-associated urinary tract infection (CAUTI), paraphimosis.'
    },
    {
        name: 'Wound Suturing',
        indications: 'Closure of clean or clean-contaminated wounds to promote healing, minimize scarring, and prevent infection.',
        contraindications: 'Dirty/infected wounds (debride/leave open for delayed primary closure), bite wounds (except face), wounds > 12-24 hours old (high infection risk).',
        equipment: 'Suture kit (needle holder, tissue forceps, suture scissors), local anesthetic (1% or 2% Lignocaine), sterile gloves and drapes, antiseptic wash, irrigation saline & syringe, suture material (e.g. 3-0 or 4-0 Nylon/Proline for extremities, 5-0 or 6-0 for face).',
        steps: [
            "Explain procedure, obtain consent, examine wound for foreign bodies, tendon, or nerve involvement.",
            "Clean wound margins with antiseptic. Clean hands, wear sterile gloves.",
            "Irrigate wound copiously with sterile normal saline to flush out dirt.",
            "Infiltrate local anesthetic (Lignocaine) into wound edges. Test sensation before starting.",
            "Drape the area. Hold needle holder 2/3rds down the needle. Insert needle at 90 degrees to skin surface.",
            "Perform simple interrupted sutures: loop needle through both margins, tie square knot (3-4 throws), cut suture leaving 4-6mm tails.",
            "Space sutures 5-10mm apart. Clean wound, apply antibiotic ointment and sterile dressing. Advise on suture removal timeline (5 days face, 7-10 days body, 10-14 days joints)."
        ],
        complications: 'Wound infection, hematoma, wound dehiscence, tissue necrosis (from excessive knot tension), hypertrophic scar.'
    },
    {
        name: 'IV Cannulation',
        indications: 'Intravenous access for fluid resuscitation, blood transfusion, administration of IV drugs, contrast media.',
        contraindications: 'Infection/cellulitis at the insertion site, AV fistula/graft in the extremity, ipsilateral side of mastectomy or lymph node clearance.',
        equipment: 'IV Cannula (18G green for blood/resuscitation, 20G pink for general medical, 22G blue for pediatrics), tourniquet, alcohol/chlorhexidine prep pad, sterile transparent dressing (Tegaderm), flush syringe (Normal Saline), clean gloves.',
        steps: [
            "Explain procedure, obtain consent. Position patient comfortably with arm supported.",
            "Apply tourniquet 10-15 cm above target vein. Ask patient to clench fist. Palpate for a straight, bouncy vein.",
            "Clean site with alcohol/chlorhexidine pad, let dry completely. Wear gloves.",
            "Hold cannula with dominant hand. Anchor vein by pulling skin distal to insertion site with non-dominant thumb.",
            "Insert cannula needle bevel up at 15-30 degrees. Watch for a 'flashback' of blood in the chamber.",
            "Lower angle slightly, advance the plastic catheter over the needle into the vein while holding the needle still.",
            "Release tourniquet. Apply digital pressure on vein proximal to catheter tip. Withdraw needle, attach saline flush to confirm patency. Secure with transparent dressing."
        ],
        complications: 'Phlebitis, hematoma, infiltration/extravasation of fluids, catheter shear, local infection.'
    },
    {
        name: 'Nasogastric (NG) Tube Insertion',
        indications: 'Gastric decompression (e.g. bowel obstruction, ileus), administration of enteral nutrition, drug delivery, gastric lavage.',
        contraindications: 'Severe midface trauma, basilar skull fracture (high risk of intracranial placement), esophageal strictures, varices, or recent gastric surgery.',
        equipment: 'Ryle\'s/NG Tube (14-16 Fr standard adult), lubricating gel (preferably water-soluble), catheter tip syringe (50 mL), stethoscope, glass of water with straw, tape/securing device, pH paper.',
        steps: [
            "Explain procedure (it can be uncomfortable), obtain consent. Position patient upright (High Fowlers).",
            "Measure tube length: from tip of nose, around earlobe, down to the xiphoid process. Mark this distance on the tube.",
            "Lubricate the distal 10-15 cm of the tube with water-soluble gel. Don clean gloves.",
            "Insert tube into nostril, sliding straight back along nasal floor (aim downward, not upward).",
            "When tube reaches the nasopharynx (resistance/coughing), ask patient to sip water and swallow. Advance tube with each swallow until the marked line is reached.",
            "Confirm placement: A) Aspirate gastric fluid and test pH (should be ≤ 5.5). B) Insufflate 30-50 mL of air while auscultating epigastrium for a whoosh. C) Gold standard: Obtain chest/abdominal X-ray.",
            "Secure tube to nose using tape. Attach to drainage bag or clamp."
        ],
        complications: 'Aspiration, epistaxis, accidental tracheal insertion/pneumothorax, esophageal perforation, mucosal ulceration.'
    },
    {
        name: 'Arterial Blood Gas (ABG) Puncture',
        indications: 'Assessment of acid-base status, ventilation (pCO2), oxygenation (pO2), and electrolyte monitoring in critical illness.',
        contraindications: 'Negative Allen\'s test (poor collateral circulation), local infection at puncture site, severe coagulopathy or active thrombolytic therapy.',
        equipment: 'ABG syringe (heparinized), 22-25G needle, alcohol prep pads, gauze, tape, ice pack (if sample transport is delayed), sterile gloves.',
        steps: [
            "Perform Modified Allen\'s Test to ensure collateral ulnar artery flow. Explain procedure to patient.",
            "Locate radial artery at wrist. Palpate the point of maximum pulsation with index and middle fingers.",
            "Clean area with alcohol pad. Open syringe kit. Wear clean gloves.",
            "Dorsiflex patient\'s wrist slightly. Hold syringe like a pencil, bevel up.",
            "Insert needle at 45-60 degrees directly over radial pulse. Watch for bright red, pulsatile flow automatically filling the syringe.",
            "Collect 1-2 mL of blood. Withdraw needle and IMMEDIATELY apply firm, continuous pressure with gauze for 5 minutes (10 mins if anticoagulated).",
            "Expel air bubbles from syringe, cap needle safely, roll syringe to mix heparin, label, and analyze immediately (or place on ice)."
        ],
        complications: 'Hematoma/bruising, arterial spasm, thrombosis, nerve damage, infection, distal ischemia.'
    }
];

function initProceduresGuide() {
    const listContainer = document.getElementById('procedureGuideList');
    if (!listContainer) return;

    listContainer.innerHTML = PROCEDURE_GUIDES.map((proc, index) => `
        <button class="list-group-item" onclick="selectProcedureGuide(${index})">
            <strong class="block">${proc.name}</strong>
        </button>
    `).join('');

    // Pre-select first procedure
    selectProcedureGuide(0);
}

window.selectProcedureGuide = function(index) {
    const proc = PROCEDURE_GUIDES[index];
    const container = document.getElementById('procedureGuideDetails');
    if (!container || !proc) return;

    // Highlights list selection
    const items = document.querySelectorAll('#procedureGuideList .list-group-item');
    items.forEach((item, idx) => {
        if (idx === index) item.classList.add('active');
        else item.classList.remove('active');
    });

    container.innerHTML = `
        <div class="procedure-guide-card animate-fadeIn">
            <h3 class="text-cyan mb-2" style="font-size: 1.4rem; font-weight: 700;">${proc.name}</h3>
            
            <div class="flex flex-column gap-4">
                <div class="detail-row">
                    <span class="detail-label">Indications</span>
                    <div class="detail-value text-secondary">${proc.indications}</div>
                </div>

                <div class="detail-row">
                    <span class="detail-label" style="color: var(--rose);">Contraindications</span>
                    <div class="detail-value text-rose" style="font-weight: 500;">${proc.contraindications}</div>
                </div>

                <div class="detail-row bg-slate-soft p-3 rounded">
                    <span class="detail-label text-cyan">Equipment Checklist</span>
                    <div class="detail-value" style="font-size: 0.85rem;">${proc.equipment}</div>
                </div>

                <div class="detail-row">
                    <span class="detail-label text-gradient-emerald">Step-by-Step Bedside Protocol</span>
                    <div class="detail-value text-left" style="margin-top: 5px;">
                        <ol style="padding-left: 20px; display: flex; flex-direction: column; gap: 8px;">
                            ${proc.steps.map(step => `<li>${step}</li>`).join('')}
                        </ol>
                    </div>
                </div>

                <div class="detail-row border-top-slate pt-3">
                    <span class="detail-label">Complications</span>
                    <div class="detail-value text-muted" style="font-size: 0.85rem;">${proc.complications}</div>
                </div>
            </div>
        </div>
    `;
};

// ==========================================================================
// 19. HEALTH MONITOR (NEWS2 Patient Vitals & Intern Wellness Tracker)
// ==========================================================================

function initNEWS2() {
    const form = document.getElementById('news2Form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const rr = parseInt(document.getElementById('newsRespiration').value);
        const scale = parseInt(document.getElementById('newsSpO2Scale').value);
        const spo2 = parseInt(document.getElementById('newsSpO2').value);
        const o2 = document.getElementById('newsAirSupport').value === 'oxygen';
        const sbp = parseInt(document.getElementById('newsSystolicBP').value);
        const hr = parseInt(document.getElementById('newsHeartRate').value);
        const consciousness = document.getElementById('newsConsciousness').value;
        const temp = parseFloat(document.getElementById('newsTemperature').value);

        let score = 0;

        // 1. Respiration Rate
        if (rr <= 8) score += 3;
        else if (rr >= 9 && rr <= 11) score += 1;
        else if (rr >= 12 && rr <= 20) score += 0;
        else if (rr >= 21 && rr <= 24) score += 2;
        else if (rr >= 25) score += 3;

        // 2. SpO2
        if (scale === 1) {
            if (spo2 <= 91) score += 3;
            else if (spo2 >= 92 && spo2 <= 93) score += 2;
            else if (spo2 >= 94 && spo2 <= 95) score += 1;
            else score += 0; // >= 96
        } else {
            // Scale 2
            if (spo2 <= 83) score += 3;
            else if (spo2 >= 84 && spo2 <= 85) score += 2;
            else if (spo2 >= 86 && spo2 <= 87) score += 1;
            else if (spo2 >= 88 && spo2 <= 92) score += 0;
            else if (spo2 >= 93) {
                if (o2) {
                    if (spo2 >= 93 && spo2 <= 94) score += 1;
                    else if (spo2 >= 95 && spo2 <= 96) score += 2;
                    else score += 3; // >= 97
                } else {
                    score += 0; // Room air >= 93
                }
            }
        }

        // 3. Supplemental Oxygen
        if (o2) {
            score += 2;
        }

        // 4. Systolic Blood Pressure
        if (sbp <= 90) score += 3;
        else if (sbp >= 91 && sbp <= 100) score += 2;
        else if (sbp >= 101 && sbp <= 110) score += 1;
        else if (sbp >= 111 && sbp <= 219) score += 0;
        else score += 3; // >= 220

        // 5. Heart Rate
        if (hr <= 40) score += 3;
        else if (hr >= 41 && hr <= 50) score += 1;
        else if (hr >= 51 && hr <= 90) score += 0;
        else if (hr >= 91 && hr <= 110) score += 1;
        else if (hr >= 111 && hr <= 130) score += 2;
        else score += 3; // >= 131

        // 6. Consciousness Level
        if (consciousness !== 'alert') {
            score += 3; // CVPU
        }

        // 7. Temperature
        if (temp <= 35.0) score += 3;
        else if (temp >= 35.1 && temp <= 36.0) score += 1;
        else if (temp >= 36.1 && temp <= 38.0) score += 0;
        else if (temp >= 38.1 && temp <= 39.0) score += 1;
        else score += 2; // >= 39.1

        // Render Results
        const valEl = document.getElementById('news2ScoreValue');
        const titleEl = document.getElementById('news2RiskTitle');
        const descEl = document.getElementById('news2RiskDesc');
        const actionBox = document.getElementById('news2ActionBox');
        const protocolEl = document.getElementById('news2ActionProtocol');

        valEl.textContent = score;
        valEl.className = 'news2-score-circle'; // reset classes

        let riskGroup = '';
        let desc = '';
        let protocol = '';

        if (score === 0) {
            valEl.classList.add('news2-low');
            riskGroup = 'Stable / No Risk';
            desc = 'Patient vitals are entirely within normal physiological parameters.';
            protocol = 'Minimum 12-hourly monitoring. Record scores on chart. Decided by ward nursing staff.';
        } else if (score >= 1 && score <= 4) {
            valEl.classList.add('news2-low');
            riskGroup = 'Low Clinical Risk';
            desc = 'Patient has minor physiological derangements.';
            protocol = 'Minimum 4-to-6 hourly monitoring. Inform the ward nurse in charge. Increase vitals charting frequency.';
        } else if (score >= 5 && score <= 6) {
            valEl.classList.add('news2-medium');
            riskGroup = 'Medium Clinical Risk (Amber Alert)';
            desc = 'Key warning threshold. Patient requires urgent clinical review.';
            protocol = 'Urgent review by ward doctor/registrar within 30 minutes. Consider escalating to ICU team if response is inadequate.';
        } else {
            // >= 7
            valEl.classList.add('news2-high');
            riskGroup = 'High Clinical Risk (Red Alert)';
            desc = 'Critical physiological instability. Immediate resuscitation required.';
            protocol = 'EMERGENCY CALL: Inform registrar and ICU registrar immediately. Transfer to ICU/MDU. Continuous monitoring required.';
        }

        titleEl.textContent = riskGroup;
        descEl.textContent = desc;
        protocolEl.textContent = protocol;
        actionBox.style.display = 'block';

        // Trigger Notification
        if (score >= 7) {
            showNotification("🚨 Critical NEWS2 Alert!", `Score is ${score} (High Risk). Immediate resuscitation & ICU call required!`, "critical");
        } else if (score >= 5) {
            showNotification("⚠️ Medium NEWS2 Alert", `Score is ${score} (Amber Alert). Urgent clinical review required within 30 minutes.`, "warning");
        } else {
            showNotification("Patient Vitals Assessed", `NEWS2 Score is ${score}. Vitals charted successfully.`, "info");
        }
    });
}

function initWellnessMonitor() {
    const form = document.getElementById('wellnessForm');
    const tableBody = document.getElementById('wellnessTableBody');
    const clearBtn = document.getElementById('clearWellnessLogsBtn');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const sleep = parseFloat(document.getElementById('wellSleep').value);
        const water = parseInt(document.getElementById('wellWater').value);
        const caffeine = parseInt(document.getElementById('wellCaffeine').value);
        const fatigue = parseInt(document.getElementById('wellFatigue').value);
        const notes = document.getElementById('wellNotes').value || 'Shift completed.';

        const log = {
            date: new Date().toISOString().split('T')[0],
            sleep,
            water,
            caffeine,
            fatigue,
            notes
        };

        appState.wellnessLogs.unshift(log);
        saveState();
        form.reset();
        
        renderWellness();
    });

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (confirm("Are you sure you want to clear your wellness history?")) {
                appState.wellnessLogs = [];
                saveState();
                renderWellness();
            }
        });
    }

    renderWellness();
}

function renderWellness() {
    const tableBody = document.getElementById('wellnessTableBody');
    const avgSleep = document.getElementById('avgSleepVal');
    const avgWater = document.getElementById('avgWaterVal');
    const avgFatigue = document.getElementById('avgFatigueVal');
    const tipsList = document.getElementById('wellnessTipsList');

    if (!tableBody) return;

    const logs = appState.wellnessLogs || [];

    if (logs.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6" class="text-center text-muted">No wellness logs entered yet. Track your daily wellness!</td></tr>`;
        avgSleep.textContent = '--';
        avgWater.textContent = '--';
        avgFatigue.textContent = '--';
        return;
    }

    // Populate Table
    tableBody.innerHTML = logs.map(log => `
        <tr>
            <td><strong>${log.date}</strong></td>
            <td>${log.sleep} hrs</td>
            <td>${log.water} glasses</td>
            <td>${log.caffeine} cups</td>
            <td><span class="status-badge ${log.fatigue >= 7 ? 'status-high' : log.fatigue >= 5 ? 'status-pending' : 'status-done'}">${log.fatigue}/10</span></td>
            <td class="text-secondary">${log.notes}</td>
        </tr>
    `).join('');

    // Compute Averages (last 7 logs)
    const recent = logs.slice(0, 7);
    const sleepSum = recent.reduce((sum, l) => sum + l.sleep, 0);
    const waterSum = recent.reduce((sum, l) => sum + l.water, 0);
    const fatigueSum = recent.reduce((sum, l) => sum + l.fatigue, 0);
    
    const sAvg = (sleepSum / recent.length).toFixed(1);
    const wAvg = (waterSum / recent.length).toFixed(1);
    const fAvg = (fatigueSum / recent.length).toFixed(1);

    avgSleep.textContent = `${sAvg}h`;
    avgWater.textContent = `${wAvg}g`;
    avgFatigue.textContent = `${fAvg}/10`;

    // Dynamic self-care advice
    let tips = [];
    if (parseFloat(sAvg) < 5.0) {
        tips.push("<span class='text-rose font-bold'>⚠️ Sleep Alert</span>: You average less than 5 hours of sleep. Inform your co-interns and take a 20-minute power nap in the duty room.");
    }
    if (parseFloat(wAvg) < 6.0) {
        tips.push("<span class='text-rose font-bold'>💧 Dehydration Warning</span>: You are not drinking enough water. Carry a dedicated 1L bottle on your rounds.");
    }
    if (parseFloat(fAvg) >= 7.0) {
        tips.push("<span class='text-rose font-bold'>🔥 Burnout Flag</span>: High average fatigue. Take a step back, notify your PG resident if you feel dizzy, and prioritize nutrition.");
    }
    
    // Default general advice
    tips.push("Try to sleep at least 6 hours, drink 8+ glasses of water, and keep caffeine under 4 cups.");
    tips.push("Eat a protein-rich meal before starting long 24-hour ward shifts.");
    
    tipsList.innerHTML = tips.map(tip => `<li>${tip}</li>`).join('');
}

// ==========================================================================
// 20. NOTIFICATION ALERT MANAGER
// ==========================================================================

window.showNotification = function(title, message, type = 'info') {
    // 1. In-App Toast Notification
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast-notification`;
    
    let icon = 'ℹ️';
    if (type === 'warning') icon = '⚠️';
    else if (type === 'critical') icon = '🚨';
    
    toast.innerHTML = `
        <span class="toast-icon ${type}">${icon}</span>
        <div class="toast-body">
            <h4 class="toast-title">${title}</h4>
            <p class="toast-message">${message}</p>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
    `;

    container.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.classList.add('show'), 50);

    // Audio Alert Sound
    playNotificationSound(type);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 5000);

    // 2. Native Browser Push Notification (if permission granted)
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, {
            body: message,
            icon: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%2306b6d4"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>'
        });
    }
};

function playNotificationSound(type) {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        if (type === 'critical') {
            // High-low alarm pattern
            oscillator.type = 'sawtooth';
            oscillator.frequency.setValueAtTime(880, audioCtx.currentTime);
            oscillator.frequency.setValueAtTime(440, audioCtx.currentTime + 0.25);
            gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
            oscillator.start();
            oscillator.stop(audioCtx.currentTime + 0.5);
        } else if (type === 'warning') {
            // Double beep
            oscillator.type = 'triangle';
            oscillator.frequency.setValueAtTime(660, audioCtx.currentTime);
            gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
            oscillator.start();
            oscillator.stop(audioCtx.currentTime + 0.15);
            
            const osc2 = audioCtx.createOscillator();
            const gain2 = oscillator.context.createGain();
            osc2.connect(gain2);
            gain2.connect(audioCtx.destination);
            osc2.type = 'triangle';
            osc2.frequency.setValueAtTime(660, audioCtx.currentTime + 0.25);
            gain2.gain.setValueAtTime(0.2, audioCtx.currentTime + 0.25);
            osc2.start(audioCtx.currentTime + 0.25);
            osc2.stop(audioCtx.currentTime + 0.4);
        } else {
            // Gentle chime
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
            oscillator.frequency.exponentialRampToValueAtTime(1046.50, audioCtx.currentTime + 0.3); // C6
            gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
            oscillator.start();
            oscillator.stop(audioCtx.currentTime + 0.4);
        }
    } catch (e) {
        console.warn("Sound play blocked or failed: ", e);
    }
}
// Request notification permissions
window.requestNotificationPermission = function() {
    if ('Notification' in window) {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                showNotification("Alerts Enabled", "You will now receive desktop alerts for critical clinical warnings!", "info");
            } else {
                alert("Permission for notifications was denied or dismissed.");
            }
        });
    } else {
        alert("Desktop notifications are not supported in this browser.");
    }
};

// ==========================================================================
// 21. GOOGLE DRIVE BACKUP & RESTORE AGENT
// ==========================================================================

let googleTokenClient = null;
let googleAccessToken = null;
let googleTokenExpiry = null;

function initGoogleDriveSync() {
    const signInBtn = document.getElementById('googleSignInBtn');
    const signOutBtn = document.getElementById('googleSignOutBtn');
    const backupBtn = document.getElementById('googleBackupBtn');
    const restoreBtn = document.getElementById('googleRestoreBtn');

    if (!signInBtn) return;

    // Check if token exists in session memory
    const storedToken = sessionStorage.getItem('google_drive_token');
    const storedExpiry = sessionStorage.getItem('google_drive_expiry');
    
    if (storedToken && storedExpiry && Date.now() < parseInt(storedExpiry)) {
        googleAccessToken = storedToken;
        googleTokenExpiry = parseInt(storedExpiry);
        toggleGoogleSyncUi(true);
        const lastBackup = localStorage.getItem('medintern_last_backup_time') || 'Never';
        document.getElementById('googleSyncStatus').textContent = `Last synced: ${lastBackup}`;
    }

    signInBtn.addEventListener('click', () => {
        const client_id = appState.profile.googleClientId;

        if (!client_id) {
            // FALLBACK TO MOCK BACKUP/RESTORE MODE FOR QUICK TESTING
            const confirmMock = confirm("No Google OAuth Client ID has been entered in your settings. Would you like to enable 'Mock Drive Sync' for testing?");
            if (confirmMock) {
                googleAccessToken = "MOCK_TOKEN_VAL_12345";
                sessionStorage.setItem('google_drive_token', googleAccessToken);
                sessionStorage.setItem('google_drive_expiry', (Date.now() + 3600 * 1000).toString());
                toggleGoogleSyncUi(true);
                const lastBackup = localStorage.getItem('medintern_last_backup_time') || 'Never';
                document.getElementById('googleSyncStatus').textContent = `Last synced: ${lastBackup} (Mock Drive)`;
                showNotification("Mock Google Drive Connected", "Drive sync configured in mock simulation mode.", "info");
            }
            return;
        }

        // Initialize GIS Client
        try {
            if (typeof google === 'undefined') {
                alert("Google client libraries are still loading. Please try again in a few seconds.");
                return;
            }

            googleTokenClient = google.accounts.oauth2.initTokenClient({
                client_id: client_id,
                scope: 'https://www.googleapis.com/auth/drive.file',
                callback: (tokenResponse) => {
                    if (tokenResponse.error !== undefined) {
                        showNotification("Google Authentication Failed", tokenResponse.error_description || "Could not log in.", "critical");
                        return;
                    }
                    googleAccessToken = tokenResponse.access_token;
                    googleTokenExpiry = Date.now() + (parseInt(tokenResponse.expires_in) * 1000);
                    
                    sessionStorage.setItem('google_drive_token', googleAccessToken);
                    sessionStorage.setItem('google_drive_expiry', googleTokenExpiry.toString());
                    
                    toggleGoogleSyncUi(true);
                    const lastBackup = localStorage.getItem('medintern_last_backup_time') || 'Never';
                    document.getElementById('googleSyncStatus').textContent = `Last synced: ${lastBackup}`;
                    showNotification("Google Drive Connected", "Signed in with Google. Backups ready.", "info");
                }
            });

            googleTokenClient.requestAccessToken({ prompt: 'consent' });
        } catch (e) {
            console.error("GIS client load error: ", e);
            alert("Error loading Google Identity Service: " + e.message);
        }
    });

    signOutBtn.addEventListener('click', () => {
        googleAccessToken = null;
        googleTokenExpiry = null;
        sessionStorage.removeItem('google_drive_token');
        sessionStorage.removeItem('google_drive_expiry');
        toggleGoogleSyncUi(false);
        showNotification("Signed Out", "Disconnected Google Drive.", "info");
    });

    backupBtn.addEventListener('click', () => {
        if (!googleAccessToken) {
            alert("Please sign in first.");
            return;
        }

        if (googleAccessToken === "MOCK_TOKEN_VAL_12345") {
            // MOCK MODE BACKUP
            backupBtn.textContent = "⌛ Backing up...";
            backupBtn.disabled = true;
            setTimeout(() => {
                const backupDataStr = JSON.stringify(appState);
                localStorage.setItem('medintern_google_drive_mock_file', backupDataStr);
                
                const nowStr = new Date().toLocaleString();
                localStorage.setItem('medintern_last_backup_time', nowStr + ' (Mock)');
                document.getElementById('googleSyncStatus').textContent = `Last synced: ${nowStr} (Mock)`;
                backupBtn.textContent = "📤 Backup logs to Drive";
                backupBtn.disabled = false;
                
                showNotification("Drive Backup Complete", "Logs successfully backed up in Mock Google Drive!", "info");
            }, 1000);
            return;
        }

        // REAL GOOGLE DRIVE API BACKUP
        backupBtn.textContent = "⌛ Uploading to Drive...";
        backupBtn.disabled = true;
        
        // Step 1: Query if file exists
        fetch(`https://www.googleapis.com/drive/v3/files?q=name='medintern_backup.json' and trashed=false`, {
            headers: { 'Authorization': `Bearer ${googleAccessToken}` }
        })
        .then(res => res.json())
        .then(data => {
            const file = data.files && data.files.length > 0 ? data.files[0] : null;
            const stateJson = JSON.stringify(appState);

            if (file) {
                // Update file
                return fetch(`https://www.googleapis.com/upload/drive/v3/files/${file.id}?uploadType=media`, {
                    method: 'PATCH',
                    headers: {
                        'Authorization': `Bearer ${googleAccessToken}`,
                        'Content-Type': 'application/json'
                    },
                    body: stateJson
                });
            } else {
                // Create file
                const metadata = {
                    name: 'medintern_backup.json',
                    mimeType: 'application/json'
                };
                
                const boundary = 'foo_bar_boundary';
                const body = [
                    `--${boundary}`,
                    'Content-Type: application/json; charset=UTF-8',
                    '',
                    JSON.stringify(metadata),
                    `--${boundary}`,
                    'Content-Type: application/json',
                    '',
                    stateJson,
                    `--${boundary}--`
                ].join('\r\n');

                return fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${googleAccessToken}`,
                        'Content-Type': `multipart/related; boundary=${boundary}`
                    },
                    body: body
                });
            }
        })
        .then(res => {
            if (!res.ok) throw new Error("API call failed: " + res.statusText);
            return res.json();
        })
        .then(resData => {
            const nowStr = new Date().toLocaleString();
            localStorage.setItem('medintern_last_backup_time', nowStr);
            document.getElementById('googleSyncStatus').textContent = `Last synced: ${nowStr}`;
            backupBtn.textContent = "📤 Backup logs to Drive";
            backupBtn.disabled = false;
            showNotification("Google Drive Backup Succeeded", "Successfully uploaded clinical logs backup to your Google Drive!", "info");
        })
        .catch(err => {
            console.error(err);
            backupBtn.textContent = "📤 Backup logs to Drive";
            backupBtn.disabled = false;
            showNotification("Backup Failed", "Error saving to Google Drive: " + err.message, "critical");
        });
    });

    restoreBtn.addEventListener('click', () => {
        if (!googleAccessToken) {
            alert("Please sign in first.");
            return;
        }

        if (!confirm("Restoring from backup will overwrite all clinical data on your current screen. Are you sure you want to proceed?")) {
            return;
        }

        if (googleAccessToken === "MOCK_TOKEN_VAL_12345") {
            // MOCK MODE RESTORE
            restoreBtn.textContent = "⌛ Restoring...";
            restoreBtn.disabled = true;
            setTimeout(() => {
                const stored = localStorage.getItem('medintern_google_drive_mock_file');
                if (!stored) {
                    showNotification("Restore Failed", "No mock backup file found on mock Google Drive.", "warning");
                    restoreBtn.textContent = "📥 Restore logs from Drive";
                    restoreBtn.disabled = false;
                    return;
                }

                try {
                    appState = JSON.parse(stored);
                    saveState();
                    
                    restoreBtn.textContent = "📥 Restore logs from Drive";
                    restoreBtn.disabled = false;
                    
                    showNotification("Restore Succeeded", "Successfully restored clinical logs from Drive. Reloading dashboard...", "info");
                    setTimeout(() => location.reload(), 1500);
                } catch(e) {
                    restoreBtn.textContent = "📥 Restore logs from Drive";
                    restoreBtn.disabled = false;
                    showNotification("Restore Failed", "Data format is corrupted.", "critical");
                }
            }, 1000);
            return;
        }

        // REAL GOOGLE DRIVE RESTORE
        restoreBtn.textContent = "⌛ Restoring...";
        restoreBtn.disabled = true;

        fetch(`https://www.googleapis.com/drive/v3/files?q=name='medintern_backup.json' and trashed=false`, {
            headers: { 'Authorization': `Bearer ${googleAccessToken}` }
        })
        .then(res => res.json())
        .then(data => {
            const file = data.files && data.files.length > 0 ? data.files[0] : null;
            if (!file) {
                throw new Error("No backup file named 'medintern_backup.json' was found in your Google Drive.");
            }

            return fetch(`https://www.googleapis.com/drive/v3/files/${file.id}?alt=media`, {
                headers: { 'Authorization': `Bearer ${googleAccessToken}` }
            });
        })
        .then(res => {
            if (!res.ok) throw new Error("Failed to download file content: " + res.statusText);
            return res.json();
        })
        .then(stateData => {
            appState = stateData;
            saveState();

            restoreBtn.textContent = "📥 Restore logs from Drive";
            restoreBtn.disabled = false;

            showNotification("Restore Complete", "Data synced from Google Drive. Reloading dashboard...", "info");
            setTimeout(() => location.reload(), 1500);
        })
        .catch(err => {
            console.error(err);
            restoreBtn.textContent = "📥 Restore logs from Drive";
            restoreBtn.disabled = false;
            showNotification("Restore Failed", err.message, "critical");
        });
    });
}

function toggleGoogleSyncUi(loggedIn) {
    const outArea = document.getElementById('googleLoggedOutArea');
    const inArea = document.getElementById('googleLoggedInArea');

    if (loggedIn) {
        outArea.classList.add('hidden');
        inArea.classList.remove('hidden');
    } else {
        outArea.classList.remove('hidden');
        inArea.classList.add('hidden');
    }
}

// ==========================================================================
// 16. APPLICATION BOOTSTRAP / LAUNCH
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. LocalStorage state read
    loadState();

    // 2. Main interface components
    initTheme();
    initNavigation();
    initSubTabs();
    initProfileModal();

    // 3. Modules logic launch
    initDutyTimer();
    renderDashboard();
    renderRotations();
    renderProcedures();
    initCaseLogger();
    initFormulary();
    initCalculators();
    initEcgAssistant();
    initRxMaker();
    initWardChecklist();
    initEmergencyProtocols();
    initDutyScheduler();
    initProceduresGuide();
    initNEWS2();
    initWellnessMonitor();
    initGoogleDriveSync();
});
