import { NavLink } from "react-router";
import "./Login.css"
import { useForm } from "react-hook-form";
import useUser from "../../services/context/useUser";

export default function Login() {

  const { register, handleSubmit } = useForm({
    defaultValues: {
      email: "agos@example.com",
      password: "1234"
    }
  });
  
  const { login } = useUser();

  return (
    <section className="login-section">
      <div className="login-container">
        <div className="login-image">
          <img src="https://res.cloudinary.com/ur7kfkyh/image/upload/v1791597976/minibag_valentino_2.jpg" alt="Login Clea Indumentaria"></img>
        </div>
        <div className="login-content">
          <div className="login-title">
            <h2 className="title">¡Bienvenidos!</h2>
            <hr className="login-line" />
            <p>Ingresá tus datos para continuar.</p>
          </div>
          <div className="login-form">
            <form onSubmit={handleSubmit(login)}>
              <label htmlFor="email">
                Correo electronico
              </label>
              <input
                id="email"
                type="email"
                {...register("email", { required: true })}
                placeholder="Escribe tu correo electronico"
              />

              <label htmlFor="password">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                {...register("password", { required: true })}
                placeholder="Escribe tu contraseña"
              />
              <button type="submit">Iniciar sesión</button>
            </form>
            <p>
              ¿Todavía no tenés cuenta?{" "}
              <NavLink className="login-link" to="/register">
                Registrate
              </NavLink>
            </p>
          </div>

        </div>
      </div>

    </section>
  )
}
