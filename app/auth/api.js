const API_URL = process.env.NEXT_PUBLIC_API_URL;

export function authUrl(path) {
  if (!API_URL) {
    throw new Error("Missing NEXT_PUBLIC_API_URL");
  }

  const base = API_URL.replace(/\/$/, "");
  const route = path.startsWith("/") ? path : `/${path}`;

  return `${base}${route}`;
}

export async function authFetch(path, options = {}) {
  const headers = {
    ...options.headers,
  };

  if (options.body) {
    headers["Content-Type"] ??= "application/json";
  }

  const response = await fetch(authUrl(path), {
    ...options,
    credentials: "include",
    headers,
  });

  const data = await readJson(response);

  if (!response.ok) {
    throw new Error(data?.message ?? data?.error ?? "Request failed");
  }

  return data;
}

async function readJson(response) {
  const text = await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
