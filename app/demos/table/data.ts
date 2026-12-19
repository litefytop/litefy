export interface LabTest {
  code: string;
  name: string;
  abbreviation: string;
  category: string;
  type: string;
  specimen: string;
  unit: string;
  range: string;
}

export const TESTS: LabTest[] = [
  { code: "2345-7", name: "Glucose", abbreviation: "GLU", category: "Chemistry", type: "Quantitative", specimen: "Serum", unit: "mg/dL", range: "70-99" },
  { code: "718-7", name: "Hemoglobin", abbreviation: "HGB", category: "Hematology", type: "Quantitative", specimen: "Whole blood", unit: "g/dL", range: "13.5-17.5" },
  { code: "4544-3", name: "Hematocrit", abbreviation: "HCT", category: "Hematology", type: "Quantitative", specimen: "Whole blood", unit: "%", range: "38.8-50.0" },
  { code: "6690-2", name: "Leukocytes", abbreviation: "WBC", category: "Hematology", type: "Quantitative", specimen: "Whole blood", unit: "10*3/uL", range: "4.5-11.0" },
  { code: "777-3", name: "Platelets", abbreviation: "PLT", category: "Hematology", type: "Quantitative", specimen: "Whole blood", unit: "10*3/uL", range: "150-450" },
  { code: "2160-0", name: "Creatinine", abbreviation: "CREA", category: "Chemistry", type: "Quantitative", specimen: "Serum", unit: "mg/dL", range: "0.7-1.3" },
  { code: "3094-0", name: "Urea nitrogen", abbreviation: "BUN", category: "Chemistry", type: "Quantitative", specimen: "Serum", unit: "mg/dL", range: "7-20" },
  { code: "1751-7", name: "Albumin", abbreviation: "ALB", category: "Chemistry", type: "Quantitative", specimen: "Serum", unit: "g/dL", range: "3.5-5.2" },
  { code: "1975-2", name: "Bilirubin.total", abbreviation: "TBIL", category: "Chemistry", type: "Quantitative", specimen: "Serum", unit: "mg/dL", range: "0.1-1.2" },
  { code: "2823-3", name: "Potassium", abbreviation: "K", category: "Chemistry", type: "Quantitative", specimen: "Serum", unit: "mmol/L", range: "3.5-5.1" },
  { code: "2951-2", name: "Sodium", abbreviation: "NA", category: "Chemistry", type: "Quantitative", specimen: "Serum", unit: "mmol/L", range: "135-145" },
  { code: "2028-9", name: "Carbon dioxide", abbreviation: "CO2", category: "Chemistry", type: "Calculated", specimen: "Serum", unit: "mmol/L", range: "22-29" },
  { code: "3016-3", name: "Thyrotropin", abbreviation: "TSH", category: "Endocrinology", type: "Quantitative", specimen: "Serum", unit: "mIU/L", range: "0.4-4.0" },
  { code: "1988-5", name: "C reactive protein", abbreviation: "CRP", category: "Immunology", type: "Quantitative", specimen: "Serum", unit: "mg/L", range: "0-5" },
  { code: "11502-2", name: "SARS-CoV-2 RNA", abbreviation: "SC2", category: "Microbiology", type: "Qualitative", specimen: "Swab", unit: "-", range: "Negative" },
  { code: "5804-0", name: "Protein", abbreviation: "PROT", category: "Chemistry", type: "Quantitative", specimen: "Urine", unit: "mg/dL", range: "0-15" },
];

export const CATEGORY_OPTIONS = [
  { label: "All categories", value: "all" },
  { label: "Chemistry", value: "Chemistry" },
  { label: "Hematology", value: "Hematology" },
  { label: "Endocrinology", value: "Endocrinology" },
  { label: "Immunology", value: "Immunology" },
  { label: "Microbiology", value: "Microbiology" },
];

export const TYPE_OPTIONS = [
  { label: "All types", value: "all" },
  { label: "Quantitative", value: "Quantitative" },
  { label: "Qualitative", value: "Qualitative" },
  { label: "Calculated", value: "Calculated" },
];

export const SPECIMEN_OPTIONS = [
  { label: "All specimens", value: "all" },
  { label: "Serum", value: "Serum" },
  { label: "Whole blood", value: "Whole blood" },
  { label: "Urine", value: "Urine" },
  { label: "Swab", value: "Swab" },
];