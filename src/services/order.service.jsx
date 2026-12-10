import api from "./api.js";
import Swal from "sweetalert2";

export async function createOrder(data) {
  try {
    const response = await api.post("/payment/create-preference", data);
    return response.data;
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error al generar la orden",
      text: error.response?.data?.message || "No se pudo generar la orden",
    });
    return null;
  }
}

export async function verifyPayment(orderId) {
  try {
  const response = await api.get(`/orders/payment/${orderId}`);
  return response.data;

  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error al verificar el pago",
      text: error.response?.data?.message ||
        "No se pudo verificar el pago"
    });

    return null;
  }
}