const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'reservaeasy_db',
    password: 'mi_password123',
    port: 5433,
});

const initDB = async () => {
    const queryServicios = `
        CREATE TABLE IF NOT EXISTS servicios (
            id SERIAL PRIMARY KEY,
            nombre VARCHAR(100) NOT NULL,
            descripcion TEXT,
            precio NUMERIC(10, 2) NOT NULL,
            duracion_minutos INT NOT NULL,
            creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `;

    const queryCitas = `
        CREATE TABLE IF NOT EXISTS citas (
            id SERIAL PRIMARY KEY,
            cliente_nombre VARCHAR(100) NOT NULL,
            cliente_email VARCHAR(100) NOT NULL,
            fecha_hora TIMESTAMP NOT NULL,
            estado VARCHAR(20) DEFAULT 'pendiente',
            servicio_id INT REFERENCES servicios(id) ON DELETE CASCADE,
            creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `;

    try {
        await pool.query(queryServicios);
        await pool.query(queryCitas);
        console.log('✅ Tablas "servicios" y "citas" verificadas/creadas correctamente en Docker');
    } catch (err) {
        console.error('X Error al crear las tablas:', err.message);
    }
};

pool.connect((err, client, release) => {
    if (err) {
        return console.error('X Error al conectar a la base de datos:', err.stack);
    }
    console.log('✅ Conectado a la base de datos PostgreSQL en Docker con éxito');
    release();
    initDB();
});

module.exports = pool;