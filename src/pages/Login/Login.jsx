import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import { useNavigate } from "react-router-dom";

const USERS = {
  admin: {
    email: "admin@test.com",
    password: "123456",
    role: "Admin",
  },
  user: {
    email: "user@test.com",
    password: "123456",
    role: "User",
  },
};

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const isValid = Object.values(USERS).some(
      (u) => u.email === email && u.password === password
    );

    if (isValid) {
      setToast({
        show: true,
        message: "Login successful",
        type: "success",
      });

      setTimeout(() => {
        login(email, password);
        navigate("/home", { replace: true });
      }, 2000);
    } else {
      setToast({
        show: true,
        message: "Invalid email or password",
        type: "error",
      });

      setTimeout(() => {
        setToast({ show: false, message: "", type: "" });
      }, 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-100">
     
      {toast.show && (
        <div className={`
            fixed top-6 left-1/2 -translate-x-1/2 z-[10000]
            px-6 py-3 rounded-lg text-white font-medium shadow-lg
            ${toast.type === "success" ? "bg-emerald-500" : "bg-red-500"}
        `} >
          {toast.message}
        </div>
      )}

      
      <form onSubmit={handleSubmit} className=" w-[340px] bg-white p-8 rounded-xl
          shadow-lg space-y-6">
    
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-bold text-gray-800">
            Login
          </h2>
          <p className="text-sm text-gray-500">
            Enter your credentials to continue
          </p>
        </div>

        
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-600">
            Email
          </label>
          <input type="email" placeholder="you@example.com" required
            className=" w-full px-3 py-2 rounded-md border border-gray-300
              outline-none focus:ring-2 focus:ring-cyan-400
              focus:border-cyan-400 transition "
            value={email}
            onChange={(e) => setEmail(e.target.value)}/>
        </div>

       
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-600">
            Password
          </label>
          <input type="password" placeholder="••••••••" required
            className=" w-full px-3 py-2 rounded-md border border-gray-300
              outline-none focus:ring-2 focus:ring-cyan-400
              focus:border-cyan-400 transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}/>
        </div>

       
        <button type="submit" className=" w-full py-2.5 rounded-md
            bg-cyan-500 hover:bg-cyan-600 text-white font-semibold
            transition ">
          Login
        </button>

       
        <p className="text-xs text-center text-gray-400">
          © 2026 Dashboard App
        </p>
      </form>
    </div>
  );
}