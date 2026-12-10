import './App.css'

function App() {
  return (
    <main className="page">
      <div className="badge">Parcial · DevOps</div>
      <h1>Despliegue automatizado con React</h1>
      <p>Esta página se construye, prueba y publica mediante GitHub Actions, Docker Hub y Oracle Cloud Infrastructure.</p>
      <div className="steps" aria-label="Etapas del pipeline">
        <span>1. Pruebas</span><span>2. Docker Hub</span><span>3. OCI</span>
      </div>
    </main>
  )
}

export default App
