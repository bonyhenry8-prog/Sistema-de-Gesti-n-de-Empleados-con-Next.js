export default function Dashboard() {
  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Panel Principal</h1>
      <p>Bienvenido al Sistema de Gestión de Empleados.</p>
      
      <div style={{ marginTop: '20px' }}>
        <a href="/empleados" style={{ padding: '10px', background: '#0070f3', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
          Gestionar Empleados
        </a>
      </div>
    </div>
  );
}