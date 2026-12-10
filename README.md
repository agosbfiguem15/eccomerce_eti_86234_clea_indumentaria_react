# Clea Indumentaria - Frontend

## Descripción del proyecto

Clea Indumentaria es una aplicación web e-commerce desarrollada como proyecto integrador final del Bootcamp Full Stack Engineer, comisión 86234, orientada a ofrecer una experiencia de compra online intuitiva, dinámica y accesible.

La plataforma permite explorar un catálogo de productos de indumentaria y marroquinería, consultar sus características y precios, gestionar un carrito de compras y realizar pagos mediante Mercado Pago Checkout Pro.

Además, cuenta con un sistema de autenticación de usuarios mediante JWT y un panel de administración que permite gestionar productos y usuarios mediante operaciones CRUD (crear, consultar, actualizar y eliminar).

La aplicación se encuentra conectada a un backend propio desarrollado con Node.js, Express y MongoDB Atlas.

## Tecnologías utilizadas

- **React + Vite:** desarrollo de la aplicación.
- **JavaScript:** lógica y funcionalidades.
- **HTML y CSS:** estructura y estilos.
- **Bootstrap:** componentes y diseño de la interfaz.
- **Font Awesome:** iconografía.
- **React Router:** navegación y protección de rutas.
- **Axios:** comunicación con la API REST.
- **React Hook Form:** formularios y validaciones.
- **SweetAlert2:** alertas y confirmaciones.
- **React Context API:** administración del estado global.
- **LocalStorage:** persistencia de la sesión y del carrito de compras.
- **Mercado Pago Checkout Pro:** procesamiento de pagos.
- **Cloudinary:** almacenamiento de imágenes mediante el backend.

## Instalación y ejecución

1. Clonar el repositorio:

   `git clone https://github.com/agosbfiguem15/eccomerce_eti_86234_clea_indumentaria_react.git`

2. Ingresar a la carpeta del proyecto:

   `cd eccomerce_eti_86234_clea_indumentaria_react`

3. Instalar las dependencias:

   `npm install`

4. Configurar las variables de entorno.

5. Iniciar el servidor del backend.

6. Ejecutar el frontend:

   `npm run dev`

7. Abrir en el navegador la dirección local indicada por Vite.

## Variables de entorno

Crear un archivo `.env` en la raíz del proyecto con la siguiente variable:

`VITE_API_BASE_URL=http://localhost:3000/api`

Esta variable permite configurar la URL base del backend con el que se comunica la aplicación.

## Funcionalidades

### Navegación y catálogo

- Página de inicio con banner, productos destacados y beneficios.
- Catálogo de productos.
- Visualización del detalle de cada producto.
- Consulta de precios, características y stock disponible.
- Visualización de imágenes almacenadas en Cloudinary.
- Página de error 404 para rutas inexistentes.

### Autenticación y autorización

- Registro de nuevos usuarios.
- Inicio de sesión conectado al backend.
- Autenticación mediante tokens JWT.
- Persistencia de la sesión mediante LocalStorage.
- Cierre de sesión.
- Administración del estado de autenticación mediante Context API.
- Menú de navegación dinámico según el estado de sesión y el rol del usuario.
- Protección de rutas administrativas.
- Diferenciación entre usuarios administradores y clientes.

### Panel de administración

- Consulta, creación, edición y eliminación de productos.
- Consulta, edición y eliminación de usuarios.
- Carga y actualización de imágenes de productos.
- Validación de formularios mediante React Hook Form.
- Confirmaciones y notificaciones mediante SweetAlert2.
- Acceso restringido a usuarios con rol administrador.

### Carrito de compras

- Incorporación de productos al carrito.
- Incremento y disminución de cantidades.
- Validación del stock disponible.
- Eliminación individual de productos.
- Opción para vaciar el carrito.
- Cálculo automático de subtotales y total de compra.
- Contador de productos en el encabezado.
- Gestión del estado global mediante React Context API.
- Persistencia del carrito mediante LocalStorage.
- Persistencia independiente del carrito de compras por usuario mediante LocalStorage.
- Gestión de un carrito independiente para visitantes sin sesión.

### Formulario de contacto

- Formulario de contacto disponible para todos los visitantes, sin necesidad de iniciar sesión.
- Validación de campos obligatorios mediante React Hook Form.
- Envío de consultas al backend mediante Axios.
- Almacenamiento de los mensajes en MongoDB Atlas.
- Confirmaciones de envío y notificaciones de errores mediante SweetAlert2.
- Limpieza automática del formulario después de un envío exitoso.
- Visualización de la ubicación del local mediante Google Maps.
- Información sobre horarios de atención.

### Proceso de compra y pagos

- Generación de órdenes de compra mediante el backend.
- Integración con Mercado Pago Checkout Pro.
- Redirección a la plataforma de pago.
- Procesamiento de pagos en entorno de prueba.
- Verificación del estado del pago mediante el backend.
- Visualización de los estados de pago aprobado, rechazado y pendiente.
- Vaciado del carrito después de confirmar un pago aprobado.

### Diseño responsive

La aplicación se adapta a diferentes tamaños de pantalla, incluyendo computadoras, tablets y dispositivos móviles, mediante CSS, Media Queries y Bootstrap.

## Estructura del proyecto

La aplicación está organizada mediante una estructura modular que facilita el mantenimiento y la reutilización del código.

- **Components:** componentes reutilizables de la interfaz.
- **Pages:** páginas principales de la aplicación.
- **Layout:** estructura general de navegación, encabezado y pie de página.
- **Services:** funciones encargadas de la comunicación con la API REST.
- **Context:** administración del estado global del carrito y de la autenticación.
- **Utils:** funciones auxiliares reutilizables.

## Usuarios de prueba

| Rol | Email | Contraseña |
|---|---|---|
| Administrador | admin@admin.com | 1234 |
| Cliente | cliente@cliente.com | 1234 |

Estas cuentas están destinadas exclusivamente a la evaluación del proyecto.

## Integración con el backend

El frontend consume una API REST desarrollada con Node.js, Express y MongoDB Atlas.

La comunicación se realiza mediante Axios, utilizando interceptores para incorporar el token JWT en las solicitudes que requieren autenticación y gestionar respuestas de sesión no autorizada.

El backend es responsable de validar los datos, gestionar los permisos de acceso, almacenar la información, procesar las imágenes y verificar las operaciones de pago.

## Integración con Mercado Pago

La aplicación utiliza Mercado Pago Checkout Pro mediante la API de Orders en un entorno de prueba.

El usuario puede finalizar una compra desde el carrito y ser redirigido a Mercado Pago para realizar el pago.

Una vez finalizada la operación, el usuario regresa al frontend, donde se verifica el estado del pago mediante el backend.

La aplicación contempla tres resultados:

- Pago aprobado: confirmación de compra y vaciado del carrito.
- Pago rechazado: notificación y conservación del carrito.
- Pago pendiente: información sobre el estado de la operación y conservación del carrito.

La recepción externa de notificaciones mediante webhook requiere una URL pública del backend.

## Próximas mejoras

- Completar la configuración del retorno automático de Mercado Pago.
- Completar la configuración externa de notificaciones mediante webhook.
- Publicar la aplicación en un entorno de producción.

## Autora

**Agostina Belén Figueroa Maidana**

Ingeniera en Informática.

Bootcamp Full Stack Engineer - Comisión 86234.

Proyecto Integrador Final - Tercera entrega.

Diciembre 2026.