import { useState } from 'react'
import './App.css'

function App() {
  const [pagina, setPagina] = useState('Inicio')
  const [nombre, setNombre] = useState('')
  const [precio, setPrecio] = useState('')
  const [duracion, setDuracion] = useState('')
  const [centro, setCentro] = useState('')
  const [nombreEmpleado, setNombreEmpleado] = useState('')
  const [apellidosEmpleado, setApellidosEmpleado] = useState('')
  const [especialidadEmpleado, setEspecialidadEmpleado] = useState('')
  const [centroEmpleado, setCentroEmpleado] = useState('')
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
  const [empleados, setEmpleados] = useState([
    {
      nombre: 'Borja',
      apellidos: 'Gonzalez',
      especialidad: 'Atencion al cliente',
      centro: 'Sede'
    },
    {
      nombre: 'Anabel',
      apellidos: 'Garcia',
      especialidad: 'Especialista',
      centro: 'Centro comercial Norte'
    },
    {
      nombre: 'Rosana',
      apellidos: 'Martinez',
      especialidad: 'Analista',
      centro: 'Tienda centro ciudad'
    }
  ])
  const [empleadoHorario, setEmpleadoHorario] = useState('')
  const [diaHorario, setDiaHorario] = useState('')
  const [entradaHorario, setEntradaHorario] = useState('')
  const [salidaHorario, setSalidaHorario] = useState('')
  const [horarios, setHorarios] = useState([
    {
      empleado: 'Borja',
      dia: 'lunes',
      entrada: '09:00',
      salida: '18:00'
    },
    {
      empleado: 'Anabel',
      dia: 'martes',
      entrada: '08:00',
      salida: '15:00'
    },
    {
      empleado: 'Rosana',
      dia: 'jueves',
      entrada: '09:30',
      salida: '13:30'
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
  function anadirEmpleado() {
    if (nombreEmpleado === '' || apellidosEmpleado === '' || especialidadEmpleado === '' || centroEmpleado === '') {
      alert('No puede haber campos vacios')
      return
    }
    const nuevoEmpleado = {
      nombre: nombreEmpleado,
      apellidos: apellidosEmpleado,
      especialidad: especialidadEmpleado,
      centro: centroEmpleado

    }
    setEmpleados([...empleados, nuevoEmpleado])
    setNombreEmpleado('')
    setApellidosEmpleado('')
    setEspecialidadEmpleado('')
    setCentroEmpleado('')
  }
  function eliminarEmpleado(indiceEliminar) {
    setEmpleados(empleados.filter((empleado, indice) => indice !== indiceEliminar))
  }
  function anadirHorario() {
    if (empleadoHorario === '' || diaHorario === '' || entradaHorario === '' || salidaHorario === '') {
      alert('No puede haber campos vacios')
      return
    }
    if (salidaHorario <= entradaHorario) {
      alert('La hora de entrada no puede ser despues de la de salida')
      return

    }
    // con esto quierocomprobr que el empleado no coincida con otro horario
for (const horario of horarios) {
  if (horario.empleado === empleadoHorario && horario.dia === diaHorario) {
    if (entradaHorario < horario.salida && salidaHorario > horario.entrada) {
      alert('El empleado tiene horario en esas mismas horas')
      return
    }
  }
}
    const nuevoHorario = {
      empleado: empleadoHorario,
      dia: diaHorario,
      entrada: entradaHorario,
      salida: salidaHorario

    }
    setHorarios([...horarios, nuevoHorario])
    setEmpleadoHorario('')
    setDiaHorario('')
    setEntradaHorario('')
    setSalidaHorario('')
  }
  function eliminarHorario(indiceEliminar) {
    setHorarios(horarios.filter((horario, indice) => indice !== indiceEliminar))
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
        {pagina === 'Empleados' && (
          <div>
            <h2>Listado de empleados</h2>
            <table>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Apellidos</th>
                  <th>Especialidad</th>
                  <th>Centro</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {empleados.map((empleado, indice) => (
                  <tr key={indice}>
                    <td>{empleado.nombre}</td>
                    <td>{empleado.apellidos}</td>
                    <td>{empleado.especialidad} </td>
                    <td>{empleado.centro}</td>
                    <td><button onClick={() => eliminarEmpleado(indice)}>Eliminar</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h3>Añadir empleado</h3>
            <input type="text" placeholder="Nombre del empleado" value={nombreEmpleado} onChange={(e) => setNombreEmpleado(e.target.value)} />
            <input type="text" placeholder="Apellidos" value={apellidosEmpleado} onChange={(e) => setApellidosEmpleado(e.target.value)} />
            <input type="text" placeholder="Especialidad" value={especialidadEmpleado} onChange={(e) => setEspecialidadEmpleado(e.target.value)} />
            <input type="text" placeholder="Centro" value={centroEmpleado} onChange={(e) => setCentroEmpleado(e.target.value)} />
            <button onClick={anadirEmpleado}>Añadir</button>
          </div>
        )}
        {pagina === 'Horarios' && (
          <div>
            <h2>Horarios</h2>
            <table>
              <thead>
                <tr>
                  <th>Empleado</th>
                  <th>Dia</th>
                  <th>Hora entrada</th>
                  <th>Hora salida</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {horarios.map((horario, indice) => (
                  <tr key={indice}>
                    <td>{horario.empleado}</td>
                    <td>{horario.dia}</td>
                    <td>{horario.entrada} </td>
                    <td>{horario.salida}</td>
                    <td><button onClick={() => eliminarHorario(indice)}>Eliminar</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h3>Añadir horario</h3>
            {/*quito funcion como en las otras pestañas para poner desplegable, dejo la misma que en las otras comentada por si no funciona la nueva opcion*/}
            {/* <input type="text" placeholder="Nombre del empleado" value={empleadoHorario} onChange={(e) => setEmpleadoHorario(e.target.value)} />*/}
            {/*<input type="text" placeholder="Día" value={diaHorario} onChange={(e) => setDiaHorario(e.target.value)}*/}
            <select value={empleadoHorario} onChange={(e) => setEmpleadoHorario(e.target.value)}>
              <option value="">Seleccionar empleado</option>
              {empleados.map((empleado, indice) => (
                <option key={indice} value={empleado.nombre}>
                  {empleado.nombre} {empleado.apellidos}
                </option>
              ))}
            </select>
            <select value={diaHorario} onChange={(e) => setDiaHorario(e.target.value)}>
              <option value="">Seleccionar día</option>
              <option value="lunes">Lunes</option>
              <option value="martes">Martes</option>
              <option value="miercoles">Miércoles</option>
              <option value="jueves">Jueves</option>
              <option value="viernes">Viernes</option>
              <option value="sabado">Sábado</option>
              <option value="domingo">Domingo</option>
            </select>
            <input type="time" placeholder="Entrada" value={entradaHorario} onChange={(e) => setEntradaHorario(e.target.value)} />
            <input type="time" placeholder="Salida" value={salidaHorario} onChange={(e) => setSalidaHorario(e.target.value)} />
            <button onClick={anadirHorario}>Añadir</button>
          </div>
        )}
      </main>
    </>
  )
}

export default App
