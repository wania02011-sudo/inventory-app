import { useState } from "react";
import { api } from "../api";

export default function Auth({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const data = await api(isRegister ? "/auth/register" : "/auth/login", "POST", form);
      onLogin(data.token);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="box small">
      <h1>{isRegister ? "Register" : "Login"}</h1>
      <form onSubmit={submit}>
        {isRegister && <input name="name" placeholder="Name" value={form.name} onChange={change} required />}
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
        <input name="password" type="password" placeholder="Password (6+)" value={form.password} onChange={change} required />
        <button>{isRegister ? "Create account" : "Login"}</button>
      </form>
      {error && <p className="error">{error}</p>}
      <button className="link" onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? "Account hai? Login karein" : "Naya account banayein"}
      </button>
    </div>
  );
}
