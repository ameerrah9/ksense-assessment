'use client';
import { useState } from 'react';
import { handleAssessment } from './actions';

export default function AssessmentPage() {
  const [status, setStatus] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function run() {
    setLoading(true);
    const result = await handleAssessment();
    setStatus(result);
    setLoading(false);
  }

  return (
    <div className='p-10 max-w-2xl mx-auto'>
      <h1 className='text-2xl font-bold mb-4'>DemoMed Assessment Runner</h1>
      <button
        onClick={run}
        disabled={loading}
        className='bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400'
      >
        {loading ? 'Processing Data...' : 'Run & Submit Assessment'}
      </button>

      {status && (
        <div className='mt-8 p-4 border rounded bg-gray-50'>
          <h2 className='font-bold'>Result:</h2>
          <pre className='text-sm overflow-auto'>
            {JSON.stringify(status, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
