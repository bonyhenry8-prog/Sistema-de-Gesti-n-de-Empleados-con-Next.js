'use client';
import { useState, useEffect } from 'react';

export default function EmpleadosPage() {
  const [empleados, setEmpleados] = useState([]);
  const [formData, setFormData] = useState({ 
    id: null, cedula: '', nombre: '', apellido: '', direccion: '', telefono: '', sangre: '', sueldo: '' 
  });
  const [isEditing, setIsEditing] = useState(false);

  const fetchEmpleados = async () => {
    const res = await fetch('/api/empleados');
    const data = await res.json();
    setEmpleados(data);
  };

  useEffect(() => { fetchEmpleados(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = isEditing ? 'PUT' : 'POST';
    
    const res = await fetch('/api/empleados', {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      alert(isEditing ? '¡Actualizado exitosamente!' : '¡Guardado exitosamente!');
      setFormData({ id: null, cedula: '', nombre: '', apellido: '', direccion: '', telefono: '', sangre: '', sueldo: '' });
      setIsEditing(false);
      fetchEmpleados();
    } else {
      alert('Error al procesar la solicitud');
    }
  };

  const startEditing = (emp) => {
    setIsEditing(true);
    setFormData({
      id: emp.emp_id,
      cedula: emp.emp_cedula,
      nombre: emp.emp_nombre,
      apellido: emp.emp_apellido,
      direccion: emp.emp_direccion,
      telefono: emp.emp_telefono,
      sangre: emp.emp_tipo_sangre,
      sueldo: emp.emp_sueldo
    });
  };

  const deleteEmpleado = async (id) => {
    if (confirm('¿Seguro que deseas eliminar?')) {
      await fetch(`/api/empleados?id=${id}`, { method: 'DELETE' });
      fetchEmpleados();
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>{isEditing ? 'Editar Empleado' : 'Registrar Empleado'}</h1>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '5px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input placeholder="Cédula" value={formData.cedula} onChange={e => setFormData({...formData, cedula: e.target.value})} required />
        <input placeholder="Nombre" value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} required />
        <input placeholder="Apellido" value={formData.apellido} onChange={e => setFormData({...formData, apellido: e.target.value})} required />
        <input placeholder="Dirección" value={formData.direccion} onChange={e => setFormData({...formData, direccion: e.target.value})} />
        <input placeholder="Teléfono" value={formData.telefono} onChange={e => setFormData({...formData, telefono: e.target.value})} />
        <input placeholder="Tipo Sangre" value={formData.sangre} onChange={e => setFormData({...formData, sangre: e.target.value})} />
        <input placeholder="Sueldo" type="number" step="0.01" value={formData.sueldo} onChange={e => setFormData({...formData, sueldo: e.target.value})} />
        <button type="submit" style={{ background: isEditing ? 'orange' : 'green', color: 'white', padding: '5px 10px' }}>
          {isEditing ? 'Actualizar' : 'Guardar'}
        </button>
        {isEditing && <button type="button" onClick={() => {setIsEditing(false); setFormData({id: null, cedula: '', nombre: '', apellido: '', direccion: '', telefono: '', sangre: '', sueldo: ''})}}>Cancelar</button>}
      </form>

     // ... dentro de tu return en src/app/empleados/page.js ...

<table border="1" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
  <thead>
    <tr>
      <th>Cédula</th>
      <th>Nombre</th>
      <th>Apellido</th>
      <th>Dirección</th>
      <th>Teléfono</th>
      <th>Sangre</th>
      <th>Sueldo</th>
      <th>Acciones</th>
    </tr>
  </thead>
  <tbody>
    {empleados.map((emp) => (
      <tr key={emp.emp_id}>
        <td>{emp.emp_cedula}</td>
        <td>{emp.emp_nombre}</td>
        <td>{emp.emp_apellido}</td>
        <td>{emp.emp_direccion}</td>
        <td>{emp.emp_telefono}</td>
        <td>{emp.emp_tipo_sangre}</td>
        <td>{emp.emp_sueldo}</td>
        <td>
          <button onClick={() => startEditing(emp)}>Editar</button>
          <button onClick={() => deleteEmpleado(emp.emp_id)} style={{ color: 'red' }}>Eliminar</button>
        </td>
      </tr>
    ))}
  </tbody>
</table>
    </div>
  );
}