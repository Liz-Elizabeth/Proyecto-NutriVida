/*
  MOLÉCULA: TarjetaServicio.jsx

  CONSERVADO:
  - Diseño original.
  - Profesionales.
  - Clases CSS.
  - Botón del carrito.

  ACTUALIZADO:
  - Identificador real de MySQL.

  ELIMINADO:
  - Identificadores antiguos escritos manualmente.
*/

import BotonAgregarCarrito from '../atomos/BotonAgregarCarrito.jsx'

function TarjetaServicio({
  idServicio,
  imagen,
  nombre,
  tipo,
  descripcion,
  incluye,
  tituloProfesionales,
  profesionales,
  etiquetaPrecio,
  precio,
  enlace
}) {

  return (
    <article className="tarjeta-servicio">

      {/* ACTUALIZADO: imagen con respaldo si falla */}
      <img
        src={imagen}
        alt={nombre}
        onError={(evento) => {
          if (!evento.currentTarget.src.endsWith('/imagen-servicio.png')) {
            evento.currentTarget.src = '/imagen-servicio.png'
          }
        }}
      />

      <div className="contenido-servicio">

        {/* CONSERVADO: categoría */}
        <p className="tipo-servicio">
          {tipo}
        </p>

        <h2>{nombre}</h2>

        <p>{descripcion}</p>

        {/* CONSERVADO: prestaciones */}
        <ul className="lista-incluye">

          {incluye.map((prestacion) => (
            <li key={prestacion}>
              {prestacion}
            </li>
          ))}

        </ul>

        <h3 className="titulo-profesionales-servicio">
          {tituloProfesionales}
        </h3>

        {/* CONSERVADO: profesionales */}
        <div className="profesionales-servicio">

          {profesionales.map((profesional) => (
            <div
              className="profesional-mini"
              key={profesional.nombre}
            >

              <img
                src={profesional.imagen}
                alt={profesional.nombre}
              />

              <div>
                <strong>{profesional.nombre}</strong>
                <span>{profesional.especialidad}</span>
              </div>

            </div>
          ))}

        </div>

        {/* Precio recibido desde el catálogo */}
        <div className="precio-servicio">
          <span>{etiquetaPrecio}</span>
          <strong>{precio}</strong>
        </div>

        <a href={enlace} className="boton-detalle">
          Ver detalle
        </a>

        {/* ACTUALIZADO: enviamos el ID real de MySQL */}
        {idServicio != null && (
          <BotonAgregarCarrito
            idServicio={idServicio}
          />
        )}

      </div>
    </article>
  )
}

export default TarjetaServicio