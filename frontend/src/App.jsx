import Login from './Login.jsx'
import ListaTareas from './ListaTareas.jsx'
import GestorTareas from './GestorTareas.jsx'
import Tablero from './Tablero.jsx'
import './App.css'

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Proyecto Tablero de Tareas</h1>
        
        <div className="componentes">
          <div className="componente">
            <h3>1. Componente Login</h3>
            <Login />
          </div>
          
          <div className="componente">
            <h3>2. Lista Básica de Tareas</h3>
            <ListaTareas />
          </div>
          
          <div className="componente">
            <h3>3. Gestor Completo de Tareas</h3>
            <GestorTareas />
          </div>
        </div>
        
        <div className="tablero-section">
          <Tablero />
        </div>
      </header>
    </div>
  )
}

export default App
