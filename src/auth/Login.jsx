import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const res = login({ email, password });
    if (!res.ok) return setErr(res.message);
    navigate("/");
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-8">Login</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full border px-3 py-2 rounded"
        />
        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full border px-3 py-2 rounded"
        />
        <button className="w-full bg-blue-600 text-white py-2 rounded cursor-pointer">
          Login
        </button>
      </form>
      {err && <div className="text-red-500 text-sm my-4">{err}</div>}
      <p className="mt-6 text-center text-sm">
        Don't have an account ?{" "}
        <span
          onClick={() => navigate("/register")}
          className="text-blue-600 cursor-pointer"
        >
          Register
        </span>
      </p>
    </div>
  );
}

export default Login;
