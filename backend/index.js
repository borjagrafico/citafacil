const express = require('express');
const app = express();
const db = require('./src/models/db');
const serviciosRoutes = require('./src/routes/servicios.routes'); 

// 1. AQUÍ AGREGAS LA LÍNEA (dependiendo de cómo nombraste tu archivo)
const citasRoutes = require('./src/routes/citas.routes'); 

// Middleware para entender JSON
app.use(express.json());

// 2. Aquí defines las rutas que usará tu aplicación
app.use('/api/servicios', serviciosRoutes);
app.use('/api/citas', citasRoutes); // <--- Y aquí registras las rutas de citas

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});