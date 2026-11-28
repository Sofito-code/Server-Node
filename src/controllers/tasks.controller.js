import * as service from '../services/tasks.service.js'

function validarTask(datos) {
    if (!datos.title || typeof datos.title !== 'string') {
        return 'title is required and must be a string'
    }
    if (!datos.category || typeof datos.category !== 'string') {
        return 'category is required and must be a string'
    }
    if (typeof datos.completed !== 'boolean') {
        return 'completed is required and must be true or false'
    }
    if (datos.description !== undefined && typeof datos.description !== 'string') {
        return 'description must be a string'
    }
    return null
}

export function listar(req, res) {
    const datos = service.listar(req.query)
    res.json({ total: datos.length, datos, status: 200 })
}

export function obtener(req, res) {
    const item = service.buscarPorId(Number(req.params.id))
    if (!item) return res.status(404).json({ error: 'Tarea no encontrada', status: 404 })
    res.json(item)
}

export function crear(req, res) {
    const error = validarTask(req.body)
    if (error) return res.status(400).json({ error: error, status: 400 })

    const nuevo = service.crear(req.body)
    res.status(201).json({ data: nuevo, status: 201 })
}

export function actualizar(req, res) {
    const item = service.buscarPorId(Number(req.params.id))
    if (!item) return res.status(404).json({ error: 'Tarea no encontrada', status: 404 })

    const error = validarTask(req.body)
    if (error) return res.status(400).json({ error: error, status: 400 })

    const actualizado = service.actualizar(item.id, req.body)
    res.status(200).json({ data: actualizado, status: 200 })
}

export function eliminar(req, res) {
    const item = service.buscarPorId(Number(req.params.id))
    if (!item) return res.status(404).json({ error: 'Tarea no encontrada', status: 404 })
    const eliminado = service.eliminar(item.id)
    res.status(200).json({ data: eliminado, status: 200 })
}
