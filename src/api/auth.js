const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

async function request(path, body) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw { network: true };
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw { status: res.status, message: data.message };
  return data;
}

// payload: { name?, email, password, role }  (role = patient | dentist | admin)
export const registerUser = (payload) => request("/auth/register", payload);
export const loginUser = (payload) => request("/auth/login", payload);
