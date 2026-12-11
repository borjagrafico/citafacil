import { useState } from 'react'
import './App.css'

function App() {
const [pagina, setPagina] = useState('Inicio')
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
      <h2>{pagina}</h2>

    </main>
    </>
  )
}

export default App
