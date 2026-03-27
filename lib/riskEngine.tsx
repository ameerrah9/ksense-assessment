import { Patient, AssessmentResults } from '@/types/patient';

export function analyzePatient(patient: Patient, results: AssessmentResults) {
  let isDataInvalid = false;
  let bpScore = 0;
  let tempScore = 0;
  let ageScore = 0;

  // --- 1. Blood Pressure Risk ---
  const bpString = String(patient.blood_pressure || '');
  const parts = bpString.split('/');
  const systolic = parseInt(parts[0]);
  const diastolic = parseInt(parts[1]);

  if (!bpString || isNaN(systolic) || isNaN(diastolic)) {
    isDataInvalid = true;
  } else {
    // Stage 2: Systolic >= 140 OR Diastolic >= 90
    if (systolic >= 140 || diastolic >= 90) bpScore = 4;
    // Stage 1: Systolic 130-139 OR Diastolic 80-89
    else if (
      (systolic >= 130 && systolic <= 139) ||
      (diastolic >= 80 && diastolic <= 89)
    )
      bpScore = 3;
    // Elevated: Systolic 120-129 AND Diastolic < 80
    else if (systolic >= 120 && systolic <= 129 && diastolic < 80) bpScore = 2;
    // Normal: Systolic < 120 AND Diastolic < 80
    else if (systolic < 120 && diastolic < 80) bpScore = 1;
  }

  // --- 2. Temperature Risk ---
  const temp = parseFloat(patient.temperature);
  if (isNaN(temp)) {
    isDataInvalid = true;
  } else {
    if (temp >= 101.0) tempScore = 2;
    else if (temp >= 99.6) tempScore = 1;
    else tempScore = 0;

    // Separate alert for Fever
    if (temp >= 99.6) results.fever_patients.push(patient.patient_id);
  }

  // --- 3. Age Risk ---
  const age = parseInt(patient.age);
  if (isNaN(age)) {
    isDataInvalid = true;
  } else {
    ageScore = age > 65 ? 2 : 1;
  }

  // --- 4. Final Categorization ---
  if (isDataInvalid) {
    results.data_quality_issues.push(patient.patient_id);
  } else {
    const totalRisk = bpScore + tempScore + ageScore;
    if (totalRisk >= 4) {
      results.high_risk_patients.push(patient.patient_id);
    }
  }
}
