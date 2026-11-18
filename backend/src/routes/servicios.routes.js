const express = require('express');
const router = express.Router();
const db = require('../models/db');

// RUTA 1: Crear un nuevo servicio (POST /api/servicios)
router.post('/', async (req, res) => {
    const { nombre, descripcion, precio, duracion_minutos } = req.body;

    if (!nombre || !precio || !duracion_minutos) {
        return res.status(400).json({ 
            error: 'Los campos nombre, precio y duracion_minutos son obligatorios.' 
        });
    }

    try {
        const query = `
            INSERT INTO servicios (nombre, descripcion, precio, duracion_minutos)
            VALUES ($1, $2, $3, $4)
            RETURNING *;
        `;
        const values = [nombre, descripcion, precio, duracion_minutos];
        const result = await db.query(query, values);

        res.status(201).json({
            mensaje: 'Servicio creado exitosamente',
            servicio: result.rows[0]
        });
    } catch (error) {
        console.error('Error al crear el servicio:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

// RUTA 2: Obtener todos los servicios (GET /api/servicios)
router.get('/', async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM servicios ORDER BY id ASC;');
        res.json(result.rows);
    } catch (error) {
        console.error('Error al consultar los servicios:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

//actualizar un servicio igual que hice con lo de la cita 
router.put('/:id', async(req, res) => {
    const {id} = req.params;
    const {nombre, descripcion, precio, duracion_minutos } = req.body;

    if(!nombre || !precio || !duracion_minutos) {
        return res.status(400).json({
            error: 'los campos nombre, precio y duracion_minutos son obligatorios.'
        });

    }
      try {
        const query = `
            UPDATE servicios 
            SET nombre = $1, descripcion = $2, precio = $3, duracion_minutos = $4 
            WHERE id = $5 
            RETURNING *;
        `;
        const values = [nombre, descripcion, precio, duracion_minutos, id];
        const result = await db.query(query, values);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'El servicio especificado no existe.' });
        }

        res.json({
            mensaje: 'Servicio actualizado exitosamente',
            servicio: result.rows[0]
        });
    } catch (error) {
        console.error('Error al actualizar el servicio:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

//eliminar un servicio como en citas
router.delete('/:id', async(req, res) => {
    const { id } = req.params;

    try {
        const result = await db.query('DELETE FROM servicios WHERE id = $1 RETURNING *;', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'El servicio especificado no existe.' });
        }

        res.json({
            mensaje: 'Servicio eliminado exitosamente',
            servicio_eliminado: result.rows[0]
        });
    } catch (error) {
        console.error('Error al eliminar el servicio:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }

})

module.exports = router;