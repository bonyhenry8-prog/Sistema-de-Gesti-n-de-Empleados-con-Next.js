import { Pool } from 'pg';

const pool = new Pool({
  user: 'postgres',           // Usuario por defecto de Postgres
  host: 'localhost',
  database: 'empleado',       // El nombre de la DB que creamos
  password: '12345678Bony',  // <--- ESCRIBE AQUÍ LA CONTRASEÑA QUE PUSISTE AL INSTALAR POSTGRES
  port: 5432,
});

export default pool;