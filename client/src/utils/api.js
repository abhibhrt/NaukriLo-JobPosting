export const signupUser = async (data) => {
  const res = await fetch(`/api/users/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const signinUser = async (data) => {
  const res = await fetch(`/api/users/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getUserProfile = async (token) => {
  const res = await fetch(`/api/users/me`, {
    headers: { "Authorization": `Bearer ${token}` },
  });
  return res.json();
};

export const updateUserProfile = async (data, token) => {
  const res = await fetch(`/api/users/update`, {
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
  const res = await fetch(`/api/applications/my`, {
    headers: { "Authorization": `Bearer ${token}` },
  });
  return res.json();
};