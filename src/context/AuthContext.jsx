import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import toast from "react-hot-toast";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser =
      localStorage.getItem("user") ||
      sessionStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    setLoading(false);
  }, []);

  const login = (
    email,
    password,
    rememberMe = false
  ) => {
    const registeredUser = JSON.parse(
      localStorage.getItem("registeredUser")
    );

    if (!registeredUser) {
      toast.error(
        "Please register first."
      );
      return false;
    }

    if (
      registeredUser.email === email &&
      registeredUser.password === password
    ) {
      const userData = {
        name: registeredUser.name,
        email: registeredUser.email,
      };

      setUser(userData);

      if (rememberMe) {
        localStorage.setItem(
          "user",
          JSON.stringify(userData)
        );
      } else {
        sessionStorage.setItem(
          "user",
          JSON.stringify(userData)
        );
      }

      toast.success("Login Successful");

      return true;
    }

    toast.error("Invalid Email or Password");

    return false;
  };

  const logout = () => {
    setUser(null);

    localStorage.removeItem("user");
    sessionStorage.removeItem("user");

    toast.success("Logged Out");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}