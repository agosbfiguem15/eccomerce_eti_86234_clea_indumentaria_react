import { useEffect, useState } from "react";
import "./ProductDetail.css"
import Swal from "sweetalert2";
import { getProductById } from "../../services/product.service.jsx";
import { Link, useParams } from "react-router";
import useOrder from "../../services/context/UseOrder.jsx";

export default function ProductDetail() {

  const [producto, setProducto] = useState();
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const id = params.id;
  const { addItemToOrder } = useOrder();

  useEffect(() => {
    async function obtenerElProducto() {
      setLoading(true);
      setProducto(undefined);
      try {
        const product = await getProductById(id);
        if (product) {
          setProducto(product);
        }
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Hubo un error al cargar el producto",
          text: `Error al cargar el producto: ${error}`,
        });
      } finally {
        setLoading(false);
      }
    }

    obtenerElProducto();
  }, [id]);

  if (loading) {
    return (
      <div className="products-loading">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p>Estamos preparando tu producto...</p>
      </div>
    );
  }

  if (!producto) {
    return (
      <div className="text-center my-5">
        <h4>No se pudo cargar el producto</h4>
        <Link to="/products">Volver al catálogo</Link>
      </div>
    );
  }
  return (
    <div className="product-container">
      <div className="product-image">
        <img src={producto?.image} alt={producto?.name} />
      </div>
      <div className="product-body">
        <p className="product-category">
          <span className="text-body-secondary">
            {producto.category}
          </span>
        </p>
        <h2 className="product-title">{producto?.name}</h2>
        <div className="product-price">Precio: <span className="highlight"> ${Number(producto?.price)}</span>
        </div>
        <p className="product-description">{producto?.description}</p>
        <div className="product-dimensions">
          <h4 className="dimensions-title">
            <span className="highlight">Dimensiones</span>
          </h4>
          <ul className="dimensions-list">
            <li>
              <strong>Altura:</strong> {producto?.height} cm
            </li>
            <li>
              <strong>Ancho:</strong> {producto?.width} cm
            </li>
            <li>
              <strong>Profundidad:</strong> {producto?.depth} cm
            </li>
          </ul>
        </div>
        <div className="product-description">
          <h4>
            <span className="highlight">Disponibilidad: </span>

            {producto.stock > 0 ? (
              <span className="text-success">
                {producto.stock} unidades disponibles
              </span>
            ) : (
              <span className="text-danger">
                Sin stock
              </span>
            )}
          </h4>
        </div>
        <div className="product-button">
          <button
            className="btn btn-secondary"
            disabled={producto.stock <= 0}
            onClick={() => addItemToOrder(producto)}
          >
            {producto.stock > 0 ? "Comprar" : "Sin stock"}
          </button>
        </div>
      </div>
    </div>
  )
}
