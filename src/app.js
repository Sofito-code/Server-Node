import express from 'express'
import tasksRouter from './routes/tasks.routes.js'
import { logger } from './middlewares/logger.js'
import cors from 'cors'

const app = express()

// desarrollo: solo tu Vite
/*app.use(cors({ origin: 'http://localhost:5173' }))*/

// producción: los dominios reales
app.use(cors({
    origin: [
        'https://tareas-crud-mui.vercel.app',
        'https://tareas-crud-mui-58cq.vercel.app'],
    methods: ['GET', 'POST', 'PUT', 'DELETE']
}))

// middlewares globales, en orden
app.use(express.json())
app.use(logger)

// rutas
app.get('/', (req, res) => res.json({ ok: true, status: 200 })) //Ejemplo basico de respuesta
app.use('/tasks', tasksRouter) //Ejemplo completo de una ruta con CRUD

// 404: ninguna ruta coincidio
app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada', status: 404 })
})

// errores no controlados (4 parametros)
app.use((err, req, res, next) => {
    console.error(err)
    res.status(500).json({ error: 'Error interno', status: 500 })
})

export default app