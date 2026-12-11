import { useState } from 'react'
import './App.css'

function App() {
  const [pagina, setPagina] = useState('Inicio')
  const [nombre, setNombre] = useState('')
  const [precio, setPrecio] = useState('')
  const [duracion, setDuracion] = useState('')
  const [centro, setCentro] = useState('')
  const [servicios, setServicios] = useState([

    {
      nombre: 'Primera opción',
      precio: 15,
      duracion: 20,
      centro: 'Centro comercial Norte'
    },
    {
      nombre: 'Segunda opción',
      precio: 25,
      duracion: 45,
      centro: 'Tienda centro ciudad'
    },
    {
      nombre: 'Tercera opción',
      precio: 40,
      duracion: 90,
      centro: 'Sede'
    }

  ])

  function anadirServicio() {
    if (nombre === '' || precio === '' || duracion === '' || centro === '') {
      alert('Debe rellenar todos los campos')
      return

    }

    if (precio < 0 || duracion < 10) {
      alert('Precio no puede ser negativo y los minutos deben ser al menos 10')
      return
    }
    const nuevoServicio = {
      nombre: nombre,
      precio: Number(precio),
      duracion: Number(duracion),
      centro: centro

    }
    setServicios([...servicios, nuevoServicio])
    setNombre('')
    setPrecio('')
    setDuracion('')
    setCentro('')
  }
  function eliminarServicio(indiceEliminar) {
    setServicios(servicios.filter((servicio, indice) => indice !== indiceEliminar))
  }
  return (
    <>
      <header>
        <h1>CitaFácil</h1>
        <p>Panel de Administración</p>
      </header>
      <nav>
        <button onClick={() => setPagina('Inicio')}>Inicio</button>
        <button onClick={() => setPagina('Agenda')}>Agenda</button>
        <button onClick={() => setPagina('Servicios')}>Servicios</button>
        <button onClick={() => setPagina('Empleados')}>Empleados</button>
        <button onClick={() => setPagina('Horarios')}>Horarios</button>
      </nav>
      <main>
        {pagina === 'Inicio' && (
          <p>Bienvenido a CitaFácil</p>
        )}
        {pagina === 'Servicios' && (
          <div>
            <h2>Listado de servicios</h2>
            <table>
              <thead>
                <tr>
                  <th>Nuestras opciones</th>
                  <th>Precio</th>
                  <th>Duración</th>
                  <th>Centro</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {servicios.map((servicio, indice) => (
                  <tr key={indice}>
                    <td>{servicio.nombre}</td>
                    <td>{servicio.precio} €</td>
                    <td>{servicio.duracion} minutos</td>
                    <td>{servicio.centro}</td>
                    <td><button onClick={() => eliminarServicio(indice)}>Eliminar</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h3>Añadir servicio</h3>
            <input type="text" placeholder="Nombre del servicio" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            <input type="number" placeholder="Precio" value={precio} onChange={(e) => setPrecio(e.target.value)} />
            <input type="number" placeholder="Minutos" value={duracion} onChange={(e) => setDuracion(e.target.value)} />
            <input type="text" placeholder="Centro" value={centro} onChange={(e) => setCentro(e.target.value)} />
            <button onClick={anadirServicio}>Añadir</button>
          </div>
        )}
      </main>
    </>
  )
}

export default App
