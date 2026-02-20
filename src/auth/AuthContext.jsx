import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

const USERS = {
  admin: {
    email: "admin@test.com",
    password: "123456",
    role: "Admin",
    firstName: "Natashia",
    lastName: "Khaleira",
  },
  user: {
    email: "user@test.com",
    password: "123456",
    role: "User",
    firstName: "Ahmed",
    lastName: "Mohamed",
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email, password) => {
    const foundUser = Object.values(USERS).find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("user", JSON.stringify(foundUser));
      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || null, 
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
