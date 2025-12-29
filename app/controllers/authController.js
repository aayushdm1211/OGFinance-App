const API_BASE = "http://10.0.2.2:5000/api/auth";
const OTP_BASE = "http://10.0.2.2:5001";

export const signup = async (username, email, password) => {
  if (!username || !email || !password) {
    throw new Error("All fields are required");
  }

  try {
    const res = await fetch(`${API_BASE}/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: username,
        email,
        password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Signup failed");
    }

    return data;
  } catch (err) {
    if (err.message === "All fields are required") throw err;
    throw new Error("Server not reachable");
  }
};

export const login = async (email, password) => {
  if (!email || !password) {
    throw new Error("Please enter all fields");
  }

  try {
    const res = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Login failed");
    }

    return data;
  } catch (err) {
    if (err.message === "Please enter all fields") throw err;
    throw new Error("Server not reachable");
  }
};

export const sendOTP = async (email) => {
  try {
    const res = await fetch(`${OTP_BASE}/send-otp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error("Failed to send OTP");
    }

    return data;
  } catch (err) {
    throw new Error("OTP server not reachable");
  }
};

export const verifyOTP = async (email, otp) => {
  try {
    const res = await fetch(`${OTP_BASE}/verify-otp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, otp }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error("Invalid OTP");
    }

    return data;
  } catch (err) {
    console.error("OTP verify error:", err);
    throw new Error("OTP server not reachable");
  }
};