const DEFAULT_API_BASE_URL = import.meta.env.PROD
  ? "/api"
  : "http://localhost:5000/api";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL
).replace(/\/+$/, "");

export async function getDashboardStats() {
  const response = await fetch(`${API_BASE_URL}/dashboard`);
  let data;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const message =
      (data && data.message) ||
      `Failed to load dashboard stats (${response.status})`;
    throw new Error(message);
  }

  return data;
}
