const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

async function readResponse(response) {
  if (!response.ok) {
    throw new Error(`Preset API request failed (${response.status})`);
  }

  return response.json();
}

export async function fetchPresets(signal) {
  const response = await fetch(`${API_BASE_URL}/presets`, { signal });
  const presets = await readResponse(response);

  if (!Array.isArray(presets)) {
    throw new Error('Preset API returned an invalid response');
  }

  return presets;
}

export async function createPreset(preset, signal) {
  const response = await fetch(`${API_BASE_URL}/presets`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(preset),
    signal,
  });

  return readResponse(response);
}

export async function fetchPresetById(id, signal) {
  const response = await fetch(
    `${API_BASE_URL}/presets/${encodeURIComponent(id)}`,
    { signal },
  );

  if (response.status === 404) {
    return null;
  }

  return readResponse(response);
}
