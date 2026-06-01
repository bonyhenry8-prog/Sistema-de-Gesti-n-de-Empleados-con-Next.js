import pool from '@/lib/db';
import { NextResponse } from 'next/server';

// GET: Consulta todos los empleados
export async function GET() {
  try {
    const result = await pool.query('SELECT * FROM empleado ORDER BY emp_id ASC');
    return NextResponse.json(result.rows);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST: Inserta un nuevo empleado
export async function POST(request) {
  try {
    const data = await request.json();
    const query = `
      INSERT INTO empleado (emp_cedula, emp_nombre, emp_apellido, emp_direccion, emp_telefono, emp_tipo_sangre, emp_sueldo)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
    `;
    const values = [data.cedula, data.nombre, data.apellido, data.direccion, data.telefono, data.sangre, data.sueldo];
    
    await pool.query(query, values);
    return NextResponse.json({ message: 'Empleado registrado con éxito' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE: Eliminar un empleado por su ID
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'ID no proporcionado' }, { status: 400 });
    }

    await pool.query('DELETE FROM empleado WHERE emp_id = $1', [id]);
    return NextResponse.json({ message: 'Empleado eliminado correctamente' });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PUT: Actualizar un empleado existente
export async function PUT(request) {
  try {
    const data = await request.json();
    const query = `
      UPDATE empleado 
      SET emp_cedula = $1, emp_nombre = $2, emp_apellido = $3, emp_direccion = $4, 
          emp_telefono = $5, emp_tipo_sangre = $6, emp_sueldo = $7
      WHERE emp_id = $8
    `;
    const values = [data.cedula, data.nombre, data.apellido, data.direccion, data.telefono, data.sangre, data.sueldo, data.id];
    
    await pool.query(query, values);
    return NextResponse.json({ message: 'Empleado actualizado con éxito' });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}