import Swal from "sweetalert2";
import api from "../services/api.js";

export async function getProducts() {
  try {
    const response = await api.get(`/products`)
    const products = response.data.products;
    return products;
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Hubo un error al obtener los productos",
      text: `Verifique nuevamente, ocurrió un error al obtener los productos: ${error.message}`,
    });
  }
}

export async function getProductById(id) {
  try {
    const response = await api.get(`/products/${id}`);
    const product = response.data.product;
    return product;
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Hubo un error al obtener los productos",
      text: `Verifique nuevamente, ocurrió un error al obtener los productos: ${error.message}`,
    });
  }
}

export async function createProduct(formData) {
  try {
    await api.post("/products", formData);

    Swal.fire({
      icon: "success",
      title: "Registro exitoso",
      text: "El producto se ha registrado correctamente",
    });

    return true;

  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error al registrar",
      text: `Verifique nuevamente, ocurrió un error al registrar el producto: ${error.message}`,
    });

    return false;
  }
}

export async function deleteProduct(id) {
  try {
    const confirmResult = await Swal.fire({
      title: "¿Estás seguro?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });
    if (!confirmResult.isConfirmed) {
      return false;
    }
    await api.delete(`/products/${id}`);
    Swal.fire({
      icon: "success",
      title: "Producto eliminado",
      text: "El producto se ha eliminado correctamente",
    });
    return true;
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error al eliminar",
      text: `Verifique nuevamente, ocurrió un error al eliminar el producto: ${error.message}`,
    });
    return false;
  }
}

export async function updateProduct(id, data) {
  try {
    await api.put(`/products/${id}`, data);
    Swal.fire({
      icon: "success",
      title: "Producto editado",
      text: "El producto se editó correctamente",
    });
    return true;
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error al editar el producto",
      text: `Verifique nuevamente, ocurrió un error al editar el producto: ${error.message}`,
    });
    return false;
  }
}