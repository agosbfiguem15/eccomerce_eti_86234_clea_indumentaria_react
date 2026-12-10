import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./ProductCard.css"
import { Link } from "react-router";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import useOrder from "../../services/context/UseOrder";

export default function ProductCard({ product }) {

  const { addItemToOrder } = useOrder();

  return (
    <div className="card">
      <div className="card-image">
        <img src={product.image} alt={product.name} />
        <Link to={`/products/products-detail/${product._id}`} className="card-view">
          <FontAwesomeIcon icon={faEye} />
        </Link>
      </div>
      <div className="card-body">
        <h4 className="card-title">{product.name}</h4>
        <p className="card-text">Precio: ${product.price}</p>
        <p className="card-text">
          <small className="text-body-secondary">{product.category}</small>
        </p>
        <button className="btn btn-secondary" disabled={product.stock <= 0} onClick={() => addItemToOrder(product)}>
          {product.stock > 0 ? "Comprar" : "Sin stock"}
        </button>
      </div>
    </div>
  )
}
