import "./Order.css";
import useOrder from "../../services/context/UseOrder.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMinus, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import Swal from "sweetalert2";

export default function Order({ isOpen, onClose }) {

  const {
    order,
    decreaseItemQuantity,
    addItemToOrder,
    handleDelete,
    total,
    clearOrder,
    checkout,
    loading
  } = useOrder();

  async function handleClearOrder() {

    const result = await Swal.fire({
      title: "¿Vaciar carrito?",
      text: "Se eliminarán todos los productos del carrito.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, vaciar",
      cancelButtonText: "Cancelar"
    });

    if (result.isConfirmed) {
      clearOrder();
    }
  }

  return (
    <div className={`order-container ${isOpen ? "open" : ""}`}>

      <div className="order-header">
        <h2>Mi carrito de compras</h2>
        <button type="button" onClick={onClose}>✕</button>
      </div>

      <div className="order-body">

        {order.length === 0 ? (
          <p className="order-empty">Tu carrito está vacío.</p>
        ) : (
          <table className="table order-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {order.map((producto) => (
                <tr key={producto._id}>
                  <td>
                    <div className="order-product">
                      <img
                        src={producto.image}
                        alt={producto.name}
                        className="order-product-image"
                      />
                      <div>
                        {producto.name}
                        <small className="d-block">
                          ${Number(producto.price)} c/u
                        </small>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="order-quantity">
                      <button
                        className="icon-order-btn"
                        type="button"
                        onClick={() => decreaseItemQuantity(producto._id)}
                        disabled={producto.quantity <= 1 || loading}
                      >
                        <FontAwesomeIcon icon={faMinus} />
                      </button>

                      {producto.quantity}

                      <button
                        className="icon-order-btn"
                        type="button"
                        onClick={() => addItemToOrder(producto)}
                        disabled={producto.quantity >= Number(producto.stock) || loading}
                      >
                        <FontAwesomeIcon icon={faPlus} />
                      </button>
                    </div>
                  </td>

                  <td>
                    ${Number(producto.price) * producto.quantity}
                  </td>

                  <td>
                    <button
                      type="button"
                      className="icon-order-btn"
                      onClick={() => handleDelete(producto)}
                      disabled={loading}
                    >
                      <FontAwesomeIcon icon={faTrash} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="order-total-card">
          <span className="total-card">Total de la compra</span>
          <strong>${total}</strong>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={checkout}
          disabled={order.length === 0 || loading}
        >
          {loading ? "Procesando compra..." : "Finalizar compra"}
        </button>

        <button
          type="button"
          className="btn btn-outline-danger mt-2"
          onClick={handleClearOrder}
          disabled={order.length === 0 || loading}
        >
          Vaciar carrito
        </button>

      </div>
    </div>
  );
}