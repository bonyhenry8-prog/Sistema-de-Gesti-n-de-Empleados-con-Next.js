import pool from '@/lib/db';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { email, password } = await request.json();
    
    // Consultamos si el usuario existe y la clave coincide
    const query = 'SELECT * FROM usuario WHERE usu_correo = $1 AND usu_clave = $2 AND usu_estado = \'A\'';
    const values = [email, password];
    
    const result = await pool.query(query, values);
    
    if (result.rows.length > 0) {
      return NextResponse.json({ message: 'Login exitoso', success: true });
    } else {
      return NextResponse.json({ message: 'Credenciales inválidas', success: false }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ message: 'Error en el servidor', error: error.message }, { status: 500 });
  }
}