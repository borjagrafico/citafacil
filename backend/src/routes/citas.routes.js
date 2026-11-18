const express = require('express');
const router = express.Router();
const db = require('../models/db');

// RUTA 1: Agendar una nueva cita (POST /api/citas)
router.post('/', async (req, res) => {
    const { cliente_nombre, cliente_email, fecha_hora, servicio_id } = req.body;

    if (!cliente_nombre || !cliente_email || !fecha_hora || !servicio_id) {
        return res.status(400).json({ 
            error: 'Los campos cliente_nombre, cliente_email, fecha_hora y servicio_id son obligatorios.' 
        });
    }

    try {
        // Verificar primero que el servicio exista en la base de datos
        const servicioExiste = await db.query('SELECT * FROM servicios WHERE id = $1;', [servicio_id]);
        if (servicioExiste.rows.length === 0) {
            return res.status(404).json({ error: 'El servicio especificado no existe.' });
        }

        const query = `
            INSERT INTO citas (cliente_nombre, cliente_email, fecha_hora, servicio_id)
            VALUES ($1, $2, $3, $4)
            RETURNING *;
        `;
        const values = [cliente_nombre, cliente_email, fecha_hora, servicio_id];
        const result = await db.query(query, values);

        res.status(201).json({
            mensaje: 'Cita agendada exitosamente',
            cita: result.rows[0]
        });
    } catch (error) {
        console.error('Error al agendar cita:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

// RUTA 2: Consultar todas las citas con detalle del servicio (GET /api/citas)
router.get('/', async (req, res) => {
    try {
        const query = `
            SELECT 
                c.id AS cita_id,
                c.cliente_nombre,
                c.cliente_email,
                c.fecha_hora,
                c.estado,
                s.nombre AS servicio_nombre,
                s.precio AS servicio_precio
            FROM citas c
            JOIN servicios s ON c.servicio_id = s.id
            ORDER BY c.fecha_hora ASC;
        `;
        const result = await db.query(query);
        res.json(result.rows);
    } catch (error) {
        console.error('Error al consultar citas:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

//voy a actualizar el estado de la cita
router.put('/:id', async (req, res) => {
    const {id} =req.params;
    const {estado} = req.body;

    if (!estado){
        return res.status(400).json({error: 'el campo estado es obligatorio.'});
    }

    try {
        const query = `
            UPDATE citas 
            SET estado = $1 
            WHERE id = $2 
            RETURNING *;
        `;
        const result = await db.query(query, [estado, id]);

        if (result.rows.length === 0){
            return res.status(404).json({ error: 'la cita especificada no existe.'});
        }
        res.json({
            mensaje: 'cita actualizada exitosamente',
            cita: result.rows[0]
        });
    } catch (error) {
        console.error('error al actualizar la cita:', error);
        res.status(500).json({error: 'error interno del servidor'});
    }
});

// voy a eliminar una cita 
router.delete('/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const result = await db.query('DELETE FROM citas WHERE id = $1 RETURNING *;', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'La cita especificada no existe.' });
        }

        res.json({
            mensaje: 'Cita eliminada exitosamente',
            cita_eliminada: result.rows[0]
        });
    } catch (error) {
        console.error('Error al eliminar la cita:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

module.exports = router;