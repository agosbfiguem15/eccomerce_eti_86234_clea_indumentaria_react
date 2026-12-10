import { createContext, useState, useEffect, useContext } from "react";
import { UserContext } from "./UserContext";
import { createOrder } from "../order.service.jsx";
import Swal from "sweetalert2";

export const OrderContext = createContext();

export default function OrderProvider({ children }) {

  const { user } = useContext(UserContext);

  const cartKey = user?._id
    ? `order_${user._id}`
    : "order_guest";

  return (
    <OrderProviderContent key={cartKey} cartKey={cartKey}>
      {children}
    </OrderProviderContent>
  );
}

function OrderProviderContent({ children, cartKey }) {

  const [order, setOrder] = useState(() => {
    try {
      const savedOrder = localStorage.getItem(cartKey);
      return savedOrder ? JSON.parse(savedOrder) : [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem(cartKey, JSON.stringify(order));
  }, [order, cartKey]);

  const totalItems = order.reduce((acumulador, producto) => {
    return acumulador + producto.quantity;
  }, 0);

  const total = order.reduce((acumulador, producto) => {
    return acumulador + Number(producto.price) * producto.quantity;
  }, 0);

  function clearOrder() {
    setOrder([]);
  }

  function addItemToOrder(producto) {

    const indiceProductoExiste = order.findIndex(
      (item) => item._id === producto._id
    );

    if (indiceProductoExiste >= 0) {
      const copiaOrder = structuredClone(order);
      const cantidadActual = copiaOrder[indiceProductoExiste].quantity;
      if (cantidadActual >= Number(producto.stock)) {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'No hay suficiente stock disponible para agregar más unidades de este producto.',
        });
        return;
      }
      copiaOrder[indiceProductoExiste].quantity += 1;
      setOrder(copiaOrder);
    } else {
      if (Number(producto.stock) <= 0) {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'No hay stock disponible para este producto.',
        });
        return;
      }
      setOrder((prevOrder) => [
        ...prevOrder,
        { ...producto, quantity: 1 }
      ]);
    }
  }

  function decreaseItemQuantity(productoId) {
    const copiaOrder = structuredClone(order);
    const indiceProducto = copiaOrder.findIndex((item) => item._id === productoId
    );
    if (indiceProducto >= 0) {
      if (copiaOrder[indiceProducto].quantity > 1) {
        copiaOrder[indiceProducto].quantity -= 1;
        setOrder(copiaOrder);
      }
    }
  }

  function removeItemFromOrder(productoId) {
    const filteredOrder = order.filter(
      (item) => item._id !== productoId
    );
    setOrder(filteredOrder);
  }

  async function handleDelete(producto) {
    const result = await Swal.fire({
      title: "¿Eliminar producto?",
      text: `¿Querés eliminar ${producto.name} del carrito?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });
    if (result.isConfirmed) {
      removeItemFromOrder(producto._id);
      Swal.fire({
        icon: "success",
        title: "Producto eliminado",
        text: "El producto se eliminó correctamente del carrito.",
      });
    }
  }

  async function checkout() {

    if (order.length === 0 || loading) return;

    setLoading(true);

    try {
      const data = {
        items: order.map((producto) => ({
          product: producto._id,
          quantity: producto.quantity
        })),
        total
      };

      const response = await createOrder(data);

      if (response?.paymentUrl) {
        window.location.href = response.paymentUrl;
      }

    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error al finalizar la compra",
        text: `Ocurrió un error al finalizar la compra: ${error}`,
      });

    } finally {
      setLoading(false);
    }
  }

  return (
    <OrderContext.Provider value={{
      order,
      setOrder,
      addItemToOrder,
      totalItems,
      decreaseItemQuantity,
      handleDelete,
      removeItemFromOrder,
      total,
      clearOrder,
      checkout,
      loading
    }}>
      {children}
    </OrderContext.Provider>
  );
}

