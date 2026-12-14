# NutriVida - Frontend

## 1. Descripción del proyecto

NutriVida es una aplicación web orientada a ofrecer
servicios nutricionales.

Permite consultar servicios, registrar usuarios,
iniciar sesión, agregar servicios al carrito,
registrar compras y administrar el catálogo.

El frontend se comunica con el backend mediante
una API REST.

## 2. Tecnologías utilizadas

- HTML
- CSS
- JavaScript
- React
- Vite
- React Bootstrap
- React Router DOM
- Axios
- JWT
- LocalStorage

## 3. Arquitectura del proyecto

Se utiliza Atomic Design para organizar
los componentes de la interfaz.

- atomos: componentes básicos.
- moleculas: agrupaciones de componentes básicos.
- organismos: secciones completas de la interfaz.
- pages: páginas de la aplicación.
- services: comunicación con el backend.
- datos: gestión de sesión y datos auxiliares.
- validaciones: validación de formularios.
- assets: imágenes y recursos visuales.

Se conserva el diseño visual desarrollado
en las evaluaciones anteriores.

## 4. Requisitos de instalación

- Visual Studio Code.
- Node.js compatible con la versión de Vite.
- npm.
- Backend NutriVida configurado y ejecutándose.
- MySQL/MariaDB iniciado.
- Puerto 5173 disponible.
- Conexión a Internet para instalar dependencias.

## 5. Instalación del frontend

1. Abrir la carpeta Proyecto-NutriVida
   en Visual Studio Code.

2. Abrir una terminal.

3. Instalar las dependencias:

```powershell
npm.cmd ci
```

Si no existe package-lock.json, utilizar:

```powershell
npm.cmd install
```

4. Ejecutar el proyecto:

```powershell
npm.cmd run dev
```

5. Ejecutar pruebas unitarias (67 casos con Vitest):

```powershell
npm.cmd test
```

6. Ingresar desde el navegador a:

http://localhost:5173

> También puede levantarse todo el stack con `docker compose up --build` desde la carpeta raíz.

## 6. Configuración del backend

El backend debe estar ejecutándose en:

http://localhost:8082

La configuración de Axios se encuentra en:

src/services/api.js

La URL base de la API es:

http://localhost:8082/api

Axios permite realizar peticiones HTTP y enviar
el token JWT en las solicitudes protegidas.

## 7. Servicios de comunicación con la API

Los archivos se encuentran en src/services/.

- api.js: configuración de Axios.
- authService.js: registro e inicio de sesión.
- servicioService.js: operaciones CRUD de servicios.
- ventaService.js: registro de compras.

## 8. Funcionalidades

### Visitante

- Visualizar la página de inicio.
- Consultar servicios nutricionales.
- Consultar detalles de servicios.
- Registrarse.
- Iniciar sesión.
- Agregar servicios al carrito.

### Usuario USER

- Iniciar sesión.
- Consultar servicios.
- Acceder a su perfil.
- Agregar servicios al carrito.
- Modificar cantidades.
- Eliminar servicios del carrito.
- Confirmar compras.
- Cerrar sesión.

### Administrador ADMIN

- Iniciar sesión.
- Acceder al panel de administración.
- Listar servicios.
- Crear servicios.
- Actualizar servicios.
- Eliminar servicios.
- Cerrar sesión.

## 9. Autenticación y seguridad

El inicio de sesión se realiza mediante el backend.

El backend genera un token JWT que permite
identificar al usuario y su rol.

LocalStorage conserva la sesión del usuario.

Axios incorpora el token JWT en las solicitudes
que requieren autenticación.

RutaProtegida.jsx controla el acceso a las páginas
según el rol del usuario.

El backend también verifica los permisos,
independientemente de las restricciones de React.

## 10. Cuentas de demostración

### Administrador

- Correo: admin@duoc.cl
- Contraseña: Admin2026!
- Rol: ADMIN

### Paciente

- Correo: paciente@duoc.cl
- Contraseña: User2026!
- Rol: USER

Estas cuentas son exclusivamente académicas.

## 11. Persistencia de datos

Los servicios, usuarios y ventas se almacenan
en MySQL mediante el backend Spring Boot.

El carrito utiliza LocalStorage para conservar
temporalmente los servicios seleccionados.

Al confirmar una compra, React envía los datos
al backend mediante Axios.

El backend calcula el total utilizando los
precios almacenados en la base de datos
y registra las ventas.

## 12. Pruebas de integración realizadas

Se verificaron localmente las siguientes operaciones:

- Inicio de sesión como administrador.
- Inicio de sesión como paciente.
- Restricción de acceso al panel administrativo.
- Consulta de servicios desde MySQL.
- Creación de servicios desde React.
- Actualización de servicios desde React.
- Eliminación de servicios desde React.
- Registro de compras desde el carrito.
- Persistencia de las ventas en MySQL.

## 13. Orden de ejecución del sistema

1. Iniciar Apache y MySQL desde XAMPP.
2. Configurar la base de datos.
3. Configurar la variable JWT_SECRET del backend.
4. Ejecutar Spring Boot desde IntelliJ.
5. Ejecutar React desde Visual Studio Code.
6. Abrir http://localhost:5173.

## 14. Alcance académico

El proyecto corresponde a una aplicación
académica Fullstack.

No incluye pagos bancarios reales.

La actualización del perfil del paciente
se encuentra pendiente.

El almacenamiento del token en LocalStorage
corresponde a una solución académica que requiere
mejoras antes de utilizarse en producción.

El plan de pruebas y la documentación completa se encuentran en `../docs/`.