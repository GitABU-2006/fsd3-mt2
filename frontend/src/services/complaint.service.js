const DEFAULT_API_BASE_URL = import.meta.env.PROD
  ? "/api"
  : "http://localhost:5000/api";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL
).replace(/\/+$/, "");

export const COMPLAINT_CATEGORIES = [
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];

export const COMPLAINT_STATUSES = ["Pending", "In Progress", "Resolved"];

async function handleResponse(response) {
  let data;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const message =
      (data && data.message) || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return data;
}

export async function getComplaints({ rollNumber, category, status } = {}) {
  const params = new URLSearchParams();
  if (rollNumber && rollNumber.trim()) {
    params.set("rollNumber", rollNumber.trim());
  }
  if (category && category.trim()) {
    params.set("category", category.trim());
  }
  if (status && status.trim()) {
    params.set("status", status.trim());
  }

  const query = params.toString();
  const url = `${API_BASE_URL}/complaints${query ? `?${query}` : ""}`;
  const response = await fetch(url);
  return handleResponse(response);
}

export async function getComplaintById(id) {
  const response = await fetch(
    `${API_BASE_URL}/complaints/${encodeURIComponent(id)}`,
  );
  return handleResponse(response);
}

export async function createComplaint(payload) {
  const response = await fetch(`${API_BASE_URL}/complaints`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function updateComplaint(id, payload) {
  const response = await fetch(
    `${API_BASE_URL}/complaints/${encodeURIComponent(id)}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    },
  );
  return handleResponse(response);
}

export async function deleteComplaint(id) {
  const response = await fetch(
    `${API_BASE_URL}/complaints/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    },
  );
  return handleResponse(response);
}
