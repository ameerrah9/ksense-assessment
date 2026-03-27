const API_KEY = 'ak_387ddfb6d0dc9a69d112df7455f75a5e3e158c9ca8e9645c';
const BASE_URL = 'https://assessment.ksensetech.com/api';

export async function fetchWithRetry(url: string, attempts = 6): Promise<any> {
  // Increased to 6
  for (let i = 0; i < attempts; i++) {
    try {
      const response = await fetch(url, {
        headers: { 'x-api-key': API_KEY || '' },
        cache: 'no-store',
      });

      if (response.status === 429 || response.status >= 500) {
        const delay = Math.pow(2, i) * 1000;

        await new Promise((res) => setTimeout(res, delay));
        continue;
      }

      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
      return await response.json();
    } catch (error: any) {
      if (i === attempts - 1) throw error;
      await new Promise((res) => setTimeout(res, 2000));
    }
  }
  throw new Error('Max retries reached');
}

export async function submitResults(results: any) {
  const response = await fetch(`${BASE_URL}/submit-assessment`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY || '',
    },
    body: JSON.stringify(results),
  });
  return await response.json();
}
