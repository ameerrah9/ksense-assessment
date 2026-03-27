'use server';

import { fetchWithRetry, submitResults } from '@/lib/apiClient';
import { analyzePatient } from '@/lib/riskEngine';
import { AssessmentResults } from '@/types/patient';

export async function handleAssessment() {
  const finalResults: AssessmentResults = {
    high_risk_patients: [],
    fever_patients: [],
    data_quality_issues: [],
  };

  let page = 1;
  let hasMore = true;

  try {
    while (hasMore) {
      const response = await fetchWithRetry(
        `https://assessment.ksensetech.com/api/patients?page=${page}&limit=5`,
      );

      response.data.forEach((patient: any) => {
        analyzePatient(patient, finalResults);
      });

      hasMore = response.pagination.hasNext;
      page++;
    }

    const submission = await submitResults(finalResults);
    return { success: true, data: submission };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
