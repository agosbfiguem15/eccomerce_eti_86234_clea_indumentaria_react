import Swal from "sweetalert2";
import api from "./api.js";

export async function createContact(data) {
  try {
    await api.post("/contact", data);

    Swal.fire({
      icon: "success",
      title: "Mensaje enviado",
      text: "Gracias por contactarnos. Pronto responderemos tu consulta."
    });

    return true;

  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error al enviar el mensaje",
      text: error.response?.data?.message || "Inténtalo nuevamente."
    });

    return false;
  }
}