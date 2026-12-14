export async function request(path = '', options = {}) {
  const response = await fetch(`/api/deployments${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || data === null) {
    throw new Error(data?.message || 'Cannot reach the server. Check that the API is running.');
  }
  return data;
}
