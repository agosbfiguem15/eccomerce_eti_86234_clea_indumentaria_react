import Swal from "sweetalert2";
import { loginUser } from "../user.service";
import { useEffect, useState } from "react";
import { UserContext } from "./UserContext";
import { useNavigate } from "react-router";

const UserProvider = ({ children }) => {

  const navigate = useNavigate()

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );
  // const [token, setToken] = useState(localStorage.getItem("token") || null);

  async function login(data) {
    try {
      const response = await loginUser(data);
      if (!response) return;
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      setUser(response.data.user);
      Swal.fire({
        icon: "success",
        title: "Bienvenido",
        text: `Hola ${response.data.user.name}, has iniciado sesión correctamente`,
        timer: 1500,
      }).then(() => {
        navigate("/home");
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error al iniciar sesión",
        text: `Verifique nuevamente, ocurrió un error al iniciar sesión: ${error}`,
      });
    }
  }

  async function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    Swal.fire({
      icon: "success",
      title: "Tu sesión ha finalizado",
      text: "Se ha cerrado tu conexón",
      timer: 1500,
    }).then(() => {
      navigate("/login");
    });
  }

  useEffect(() => {
    window.addEventListener("auth:logout", logout);
    return () => window.removeEventListener("auth:logout", logout)
  }, [])

  return (
    <UserContext.Provider value={{
      user,
      login,
      logout
      // isAdmin: user?.role === "admin"
    }}>
      {children}
    </UserContext.Provider>
  );
};

export { UserProvider, UserContext };