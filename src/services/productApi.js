const API_BASE_URL = 'http://127.0.0.1:8000';

async function handleResponse(response) {
  let data = null;
  const text = await response.text();

  if (text) {
    try {
      data = JSON.parse(text);
    } catch (error) {
      throw new Error('Received invalid JSON from server.');
    }
  }

  if (!response.ok) {
    const message = data?.detail || response.statusText || 'Request failed';
    throw new Error(message);
  }

  return data;
}

export async function createProduct(payload) {
  const response = await fetch(`${API_BASE_URL}/create_product`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  return handleResponse(response);
}

export async function getProducts() {
  const response = await fetch(`${API_BASE_URL}/get_product`, {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
    },
  });

  return handleResponse(response);
}


