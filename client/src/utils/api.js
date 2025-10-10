const API_BASE = import.meta.env.VITE_API_URL;

export const signupUser = async (data) => {
  const res = await fetch(`${API_BASE}/users/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const signinUser = async (data) => {
  const res = await fetch(`${API_BASE}/users/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getUserProfile = async (token) => {
  const res = await fetch(`${API_BASE}/users/me`, {
    headers: { "Authorization": `Bearer ${token}` },
  });
  return res.json();
};

export const updateUserProfile = async (data, token) => {
  const res = await fetch(`${API_BASE}/users/update`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getUserApplications = async (token) => {
  const res = await fetch(`${API_BASE}/applications/my`, {
    headers: { "Authorization": `Bearer ${token}` },
  });
  return res.json();
};