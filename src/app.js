import express from 'express'
import productosRouter from './routes/productos.routes.js'
import { logger } from './middlewares/logger.js'

const app = express()

// middlewares globales, en orden
app.use(express.json())
app.use(logger)

// rutas
app.get('/', (req, res) => res.json({ ok: true })) //Ejemplo basico de respuesta
app.use('/productos', productosRouter) //Ejemplo completo de una ruta con CRUD

// 404: ninguna ruta coincidio
app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' })
})

// errores no controlados (4 parametros)
app.use((err, req, res, next) => {
    console.error(err)
    res.status(500).json({ error: 'Error interno' })
})

export default app