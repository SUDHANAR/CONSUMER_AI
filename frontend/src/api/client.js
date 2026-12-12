const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

async function parseJsonOrError(response) {
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const message =
      payload?.detail ||
      payload?.message ||
      `Request failed with status ${response.status}.`;
    const err = new Error(message);
    err.status = response.status;
    throw err;
  }

  return payload;
}

export async function fetchHealth() {
  const res = await fetch(`${API_BASE}/api/health`);
  return parseJsonOrError(res);
}

export async function fetchVerifiedRights() {
  const res = await fetch(`${API_BASE}/api/rights`);
  return parseJsonOrError(res);
}

export async function analyzeDispute({
  complaintText,
  purchaseMode,
  language,
  tone,
  consumerName,
  orderReference,
  files,
}) {
  const formData = new FormData();
  formData.append("complaint_text", complaintText);
  formData.append("purchase_mode", purchaseMode);
  formData.append("language", language);
  formData.append("tone", tone);
  if (consumerName?.trim()) {
    formData.append("consumer_name", consumerName.trim());
  }
  if (orderReference?.trim()) {
    formData.append("order_reference", orderReference.trim());
  }

  for (const file of files || []) {
    formData.append("files", file);
  }

  const res = await fetch(`${API_BASE}/api/analyze`, {
    method: "POST",
    body: formData,
  });
  return parseJsonOrError(res);
}

export async function regenerateComplaintLetter({
  analysis,
  tone,
  language,
  consumerName,
  consumerContact,
  customRemedy,
}) {
  const res = await fetch(`${API_BASE}/api/letter/regenerate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      analysis,
      tone,
      language,
      consumer_name: consumerName || null,
      consumer_contact: consumerContact || null,
      custom_remedy: customRemedy || null,
    }),
  });
  return parseJsonOrError(res);
}

export async function askConsumerRights({ question, language, complaintContext }) {
  const res = await fetch(`${API_BASE}/api/rights/ask`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      question,
      language,
      complaint_context: complaintContext || null,
    }),
  });
  return parseJsonOrError(res);
}
