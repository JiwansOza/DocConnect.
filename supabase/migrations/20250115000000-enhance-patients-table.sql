-- Enhance patients table with comprehensive medical fields
-- Based on anesthesia record form requirements

-- Add new medical fields to patients table
ALTER TABLE public.patients 
ADD COLUMN IF NOT EXISTS weight_kg DECIMAL(5,2),
ADD COLUMN IF NOT EXISTS hospital TEXT,
ADD COLUMN IF NOT EXISTS chief_complaint TEXT,
ADD COLUMN IF NOT EXISTS diagnosis TEXT,
ADD COLUMN IF NOT EXISTS drug_history TEXT,
ADD COLUMN IF NOT EXISTS past_anesthesia_history TEXT;

-- Add vital signs fields
ALTER TABLE public.patients 
ADD COLUMN IF NOT EXISTS temperature DECIMAL(4,1),
ADD COLUMN IF NOT EXISTS pulse INTEGER,
ADD COLUMN IF NOT EXISTS blood_pressure TEXT,
ADD COLUMN IF NOT EXISTS respiration INTEGER;

-- Add laboratory values fields
ALTER TABLE public.patients 
ADD COLUMN IF NOT EXISTS hemoglobin DECIMAL(4,1),
ADD COLUMN IF NOT EXISTS blood_group TEXT,
ADD COLUMN IF NOT EXISTS total_count TEXT,
ADD COLUMN IF NOT EXISTS platelets TEXT,
ADD COLUMN IF NOT EXISTS bleeding_time TEXT,
ADD COLUMN IF NOT EXISTS clotting_time TEXT,
ADD COLUMN IF NOT EXISTS prothrombin_time TEXT,
ADD COLUMN IF NOT EXISTS urine_albumin TEXT,
ADD COLUMN IF NOT EXISTS urine_sugar TEXT,
ADD COLUMN IF NOT EXISTS random_blood_sugar INTEGER,
ADD COLUMN IF NOT EXISTS post_prandial_blood_sugar INTEGER,
ADD COLUMN IF NOT EXISTS blood_urea INTEGER,
ADD COLUMN IF NOT EXISTS serum_creatinine DECIMAL(5,2),
ADD COLUMN IF NOT EXISTS serum_sodium INTEGER,
ADD COLUMN IF NOT EXISTS serum_potassium DECIMAL(4,2),
ADD COLUMN IF NOT EXISTS serum_chloride INTEGER,
ADD COLUMN IF NOT EXISTS serum_bilirubin_total DECIMAL(4,2),
ADD COLUMN IF NOT EXISTS serum_bilirubin_indirect DECIMAL(4,2),
ADD COLUMN IF NOT EXISTS serum_bilirubin_direct DECIMAL(4,2),
ADD COLUMN IF NOT EXISTS serum_gpt INTEGER,
ADD COLUMN IF NOT EXISTS serum_got INTEGER,
ADD COLUMN IF NOT EXISTS serum_alkaline_phosphatase INTEGER,
ADD COLUMN IF NOT EXISTS serum_protein_total DECIMAL(4,1),
ADD COLUMN IF NOT EXISTS serum_protein_albumin DECIMAL(4,1),
ADD COLUMN IF NOT EXISTS serum_protein_globulin DECIMAL(4,1);

-- Add systemic examination fields
ALTER TABLE public.patients 
ADD COLUMN IF NOT EXISTS respiratory_system TEXT,
ADD COLUMN IF NOT EXISTS cardiovascular_system TEXT,
ADD COLUMN IF NOT EXISTS per_abdomen TEXT,
ADD COLUMN IF NOT EXISTS central_nervous_system TEXT,
ADD COLUMN IF NOT EXISTS asa_classification TEXT;

-- Add additional investigations fields
ALTER TABLE public.patients 
ADD COLUMN IF NOT EXISTS ecg TEXT,
ADD COLUMN IF NOT EXISTS chest_xray TEXT,
ADD COLUMN IF NOT EXISTS other_investigations TEXT;

-- Add comments for documentation
COMMENT ON COLUMN public.patients.weight_kg IS 'Patient weight in kilograms';
COMMENT ON COLUMN public.patients.hospital IS 'Hospital where patient is being treated';
COMMENT ON COLUMN public.patients.chief_complaint IS 'Primary reason for visit';
COMMENT ON COLUMN public.patients.diagnosis IS 'Clinical diagnosis';
COMMENT ON COLUMN public.patients.drug_history IS 'Current medications and drug history';
COMMENT ON COLUMN public.patients.past_anesthesia_history IS 'Previous anesthesia experiences';
COMMENT ON COLUMN public.patients.temperature IS 'Body temperature in Celsius';
COMMENT ON COLUMN public.patients.pulse IS 'Heart rate in beats per minute';
COMMENT ON COLUMN public.patients.blood_pressure IS 'Blood pressure in mmHg format (e.g., 120/80)';
COMMENT ON COLUMN public.patients.respiration IS 'Respiratory rate per minute';
COMMENT ON COLUMN public.patients.hemoglobin IS 'Hemoglobin percentage';
COMMENT ON COLUMN public.patients.blood_group IS 'Blood group (e.g., A+, B-, O+, AB+)';
COMMENT ON COLUMN public.patients.total_count IS 'Total white blood cell count';
COMMENT ON COLUMN public.patients.platelets IS 'Platelet count';
COMMENT ON COLUMN public.patients.random_blood_sugar IS 'Random blood sugar in mg/dL';
COMMENT ON COLUMN public.patients.blood_urea IS 'Blood urea in mg/dL';
COMMENT ON COLUMN public.patients.serum_creatinine IS 'Serum creatinine in mg/dL';
COMMENT ON COLUMN public.patients.serum_sodium IS 'Serum sodium in mEq/L';
COMMENT ON COLUMN public.patients.serum_potassium IS 'Serum potassium in mEq/L';
COMMENT ON COLUMN public.patients.serum_chloride IS 'Serum chloride in mEq/L';
COMMENT ON COLUMN public.patients.serum_bilirubin_total IS 'Total serum bilirubin in mg/dL';
COMMENT ON COLUMN public.patients.serum_bilirubin_indirect IS 'Indirect serum bilirubin in mg/dL';
COMMENT ON COLUMN public.patients.serum_bilirubin_direct IS 'Direct serum bilirubin in mg/dL';
COMMENT ON COLUMN public.patients.serum_gpt IS 'Serum GPT/ALT in U/L';
COMMENT ON COLUMN public.patients.serum_got IS 'Serum GOT/AST in U/L';
COMMENT ON COLUMN public.patients.serum_alkaline_phosphatase IS 'Serum alkaline phosphatase in U/L';
COMMENT ON COLUMN public.patients.serum_protein_total IS 'Total serum protein in g/dL';
COMMENT ON COLUMN public.patients.serum_protein_albumin IS 'Serum albumin in g/dL';
COMMENT ON COLUMN public.patients.serum_protein_globulin IS 'Serum globulin in g/dL';
COMMENT ON COLUMN public.patients.respiratory_system IS 'Respiratory system examination findings';
COMMENT ON COLUMN public.patients.cardiovascular_system IS 'Cardiovascular system examination findings';
COMMENT ON COLUMN public.patients.per_abdomen IS 'Per abdomen examination findings';
COMMENT ON COLUMN public.patients.central_nervous_system IS 'Central nervous system examination findings';
COMMENT ON COLUMN public.patients.asa_classification IS 'American Society of Anesthesiologists Physical Status Classification (I-V)';
COMMENT ON COLUMN public.patients.ecg IS 'Electrocardiogram findings';
COMMENT ON COLUMN public.patients.chest_xray IS 'Chest X-Ray findings';
COMMENT ON COLUMN public.patients.other_investigations IS 'Additional investigation results';

-- Create indexes for commonly queried medical fields
CREATE INDEX IF NOT EXISTS idx_patients_blood_group ON public.patients(blood_group);
CREATE INDEX IF NOT EXISTS idx_patients_asa_classification ON public.patients(asa_classification);
CREATE INDEX IF NOT EXISTS idx_patients_hospital ON public.patients(hospital); 