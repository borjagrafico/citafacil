import { useState } from 'react'
import './App.css'

function App() {
  const [pagina, setPagina] = useState('Inicio')
  const [usuario, setUsuario] = useState('')  
  const [contrasena, setContrasena] = useState('')
  const [acceso, setAcceso] = useState(false)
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
  const [clienteCita, setClienteCita] = useState('')
  const [servicioCita, setServicioCita] = useState('')
  const [empleadoCita, setEmpleadoCita] = useState('')
  const [fechaCita, setFechaCita] = useState('')
  const [horaCita, setHoraCita] = useState('')
  const [estadoCita, setEstadoCita] = useState('Pendiente')
  const [citas, setCitas] = useState([
    {
      cliente: 'Pablo Perez',
      servicio: 'Primera opción',
      duracion: 20,
      empleado: 'Borja',
      fecha: '2026-12-14',
      hora: '10:00',
      estado: 'Confirmada'
    },
    {
      cliente: 'Francisco Perez',
      servicio: 'Segunda opción',
      duracion: 45,
      empleado: 'Anabel',
      fecha: '2026-12-15',
      hora: '14:00',
      estado: 'Cancelada'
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
  //esta funcion la añadoo para pasar las horas a minutos y poder validar luego las reservas de citas , por horas podría solapar sino citas de empleados
  function convertirMinutos(hora) {
    const partes = hora.split(':')
    const horas = Number(partes[0])
    const minutos = Number(partes[1])
    return horas * 60 + minutos
  }
  function anadirCita() {
    if (clienteCita === '' || servicioCita === '' || empleadoCita === '' || fechaCita === '' || horaCita === '' || estadoCita === '') {
      alert('No puede haber campos vacios')
      return
    }
    //aqui saco el día de la semana según la fecha
    const dias = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado']
    const fecha = new Date(fechaCita + 'T00:00:00')
    const dia = dias[fecha.getDay()]
    //aqui se busca el servvicio para ver su duracion 
    const servicioSeleccionado = servicios.find(servicio => servicio.nombre === servicioCita)
    if (!servicioSeleccionado) {
      alert('No se encuentra el servicio')
      return
    }
    //aqui calculo cuando empieza y acaba cada cita
    const inicioCita = convertirMinutos(horaCita)
    const finCita = inicioCita + servicioSeleccionado.duracion
    //aqui miro si es posible asignar la cita o no hay disponibilidad
    let disponible = false
    for (const horario of horarios) {
      if (horario.empleado === empleadoCita && horario.dia === dia) {
        if (inicioCita >= convertirMinutos(horario.entrada) &&
          finCita <= convertirMinutos(horario.salida)) {
          disponible = true
        }
      }
    }
    //aqui no damos cita si no está disponible 
    if (!disponible) {
      alert('No tiene cita en este horario, disculpe las molestias')
      return
    }
    for (const cita of citas) {
      if (cita.empleado === empleadoCita &&
        cita.fecha === fechaCita &&
        cita.estado !== 'Cancelada' &&
        estadoCita !== 'Cancelada') {
        const inicioOtraCita = convertirMinutos(cita.hora)
        const finOtraCita = inicioOtraCita + cita.duracion
        if (inicioCita < finOtraCita && finCita > inicioOtraCita) {
          alert('El empleado ya tiene una cita en ese horario')
          return
        }
      }
    }

    const nuevaCita = {
      cliente: clienteCita,
      servicio: servicioCita,
      duracion: servicioSeleccionado.duracion,
      empleado: empleadoCita,
      fecha: fechaCita,
      hora: horaCita,
      estado: estadoCita
    }
    setCitas([...citas, nuevaCita])
    setClienteCita('')
    setServicioCita('')
    setEmpleadoCita('')
    setHoraCita('')
    setFechaCita('')
    setEstadoCita('Pendiente')
  }
  function eliminarCita(indiceEliminar) {
    setCitas(citas.filter((cita, indice) => indice !== indiceEliminar))
  }
  function iniciarSesion() {
    if (usuario === '' || contrasena === '') {
      alert('No puede haber campos vacios')
      return
    }
    if (usuario === 'admin' && contrasena === '1234') {
      setAcceso(true)
    }
    else {
      alert('Usuario o contraseña incorrecto')
      return
    }
  }
  if (!acceso) {
    return (
      <div className="acceso">
        <h1>CitaFácil</h1>
        <h2>Iniciar sesión</h2>
        <input type="text" placeholder="Usuario" value={usuario} onChange={(e) => setUsuario(e.target.value)} />
        <input type="password" placeholder="Contraseña" value={contrasena} onChange={(e) => setContrasena(e.target.value)} />
        <button onClick={iniciarSesion}>Acceder</button>
      </div>
    )
  }
  function cerrarSesion() {
    setAcceso(false)
    setUsuario('')
    setContrasena('')
    setPagina('Inicio')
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
        <button onClick={cerrarSesion}>Cerrar sesión</button>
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
        {pagina === 'Agenda' && (
          <div>
            <h2>Agenda citas</h2>
            <table>
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Servicio</th>
                  <th>Empleado</th>
                  <th>Fecha</th>
                  <th>Hora</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {citas.map((citas, indice) => (
                  <tr key={indice}>
                    <td>{citas.cliente}</td>
                    <td>{citas.servicio}</td>
                    <td>{citas.empleado} </td>
                    <td>{citas.fecha}</td>
                    <td>{citas.hora}</td>
                    <td>{citas.estado}</td>
                    <td><button onClick={() => eliminarCita(indice)}>Eliminar</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h3>Añadir cita</h3>
            <input type="text" placeholder="Nombre del cliente" value={clienteCita} onChange={(e) => setClienteCita(e.target.value)} />
            <select value={servicioCita} onChange={(e) => setServicioCita(e.target.value)}>
              <option value="">Seleccionar servicio</option>
              {servicios.map((servicio, indice) => (
                <option key={indice} value={servicio.nombre}>
                  {servicio.nombre}
                </option>
              ))}
            </select>
            <select value={empleadoCita} onChange={(e) => setEmpleadoCita(e.target.value)}>
              <option value="">Seleccionar empleado</option>
              {empleados.map((empleado, indice) => (
                <option key={indice} value={empleado.nombre}>
                  {empleado.nombre} {empleado.apellidos}
                </option>
              ))}
            </select>
            <input type="date" placeholder="Fecha" value={fechaCita} onChange={(e) => setFechaCita(e.target.value)} />
            <input type="time" placeholder="Hora" value={horaCita} onChange={(e) => setHoraCita(e.target.value)} />
            <select value={estadoCita} onChange={(e) => setEstadoCita(e.target.value)}>
              <option value="Pendiente">Pendiente</option>
              <option value="Confirmada">Confirmada</option>
              <option value="Cancelada">Cancelada</option>
            </select>
            <button onClick={anadirCita}>Añadir</button>
          </div>
        )}
      </main>
    </>
  )
}

export default App
