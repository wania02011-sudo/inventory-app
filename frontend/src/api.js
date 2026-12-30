// Backend ka address: deploy par VITE_API_URL se aata hai
const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function api(path, method = "GET", body) {
  const token = localStorage.getItem("token");
  const res = await fetch(BASE + "/api" + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: "Bearer " + token }),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}
