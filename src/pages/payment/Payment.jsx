import { Link, useParams, Navigate } from "react-router";
import { useEffect, useState } from "react";
import { verifyPayment } from "../../services/order.service.jsx";
import useOrder from "../../services/context/UseOrder.jsx";
import "./Payment.css";
import Swal from "sweetalert2";

export default function Payment() {

  const { id } = useParams();
  const { clearOrder } = useOrder();
  const [status, setStatus] = useState("unknown");
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function comprobarPago() {

      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      if (!id || id === "null") {
        setStatus("unknown");
        setLoading(false);
        return;
      }

      try {
        const response = await verifyPayment(id);

        if (response?.success) {
          if (response.status === "approved") {
            setStatus("success");
            clearOrder();
          } else if (
            response.status === "pending" ||
            response.status === "in_process" ||
            response.status === "processing" ||
            response.status === "created" ||
            response.status === "action_required"
          ) {
            setStatus("pending");
          } else if (
            response.status === "rejected" ||
            response.status === "cancelled" ||
            response.status === "failed" ||
            response.status === "expired"
          ) {
            setStatus("failure");

          } else {
            setStatus("unknown");
          }
        } else {
          setStatus("unknown");
        }

      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Error al verificar el pago",
          message: `Ocurrió un error al verificar el pago: ${error.message}`,
        });
        setStatus("unknown");
      } finally {
        setLoading(false);
      }
    }
    comprobarPago();

  }, [id]);

  const paymentStatus = {
    success: {
      title: "¡Gracias por tu compra!",
      message: "Tu pago fue aprobado correctamente. Estamos preparando tu pedido.",
      color: "payment-success"
    },
    failure: {
      title: "No se pudo completar el pago",
      message: "Podés volver a intentarlo desde tu carrito.",
      color: "payment-failure"
    },
    pending: {
      title: "Pago pendiente",
      message: "Tu pago se encuentra pendiente de confirmación.",
      color: "payment-pending"
    },
    unknown: {
      title: "Estado de pago desconocido",
      message: "No pudimos verificar el estado de tu pago.",
      color: "payment-unknown"
    }
  };

  const payment = paymentStatus[status];

  if (!localStorage.getItem("token")) {
    return <Navigate to="/login" replace />;
  }

  if (loading) {
    return (
      <div className="payment-container">
        <div className="payment-card">

          <div
            className="payment-spinner"
            role="status"
            aria-label="Cargando"
          ></div>

          <p className="payment-loading-message">
            Estamos verificando el estado de tu pago...
          </p>

        </div>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <div className="payment-card">

        <h2 className={`payment-title ${payment.color}`}>
          {payment.title}
        </h2>

        <p className="payment-message">
          {payment.message}
        </p>

        <Link to="/products" className="payment-button">
          Volver al catálogo
        </Link>

      </div>
    </div>
  );
}