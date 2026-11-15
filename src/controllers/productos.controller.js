import * as service from '../services/productos.service.js'

export function listar(req, res, next) {
    const datos = service.listar(req.query)
    res.json({ total: datos.length, datos })
}

export function obtener(req, res, next) {
    const item = service.buscarPorId(Number(req.params.id))
    if (!item) return res.status(404).json({ error: 'Producto no encontrado' })
    res.json(item)
}

export function crear(req, res, next) {
    const { nombre, precio } = req.body
    if (!nombre || typeof precio !== 'number') {
        return res.status(400).json({ error: 'nombre y precio son obligatorios' })
    }
    const nuevo = service.crear(req.body)
    res.status(201).json(nuevo)
}

export function actualizar(req, res, next) {
    const item = service.buscarPorId(Number(req.params.id))
    if (!item) return res.status(404).json({ error: 'Producto no encontrado' })
    const { nombre, precio } = req.body
    if (!nombre || typeof precio !== 'number') {
        return res.status(400).json({ error: 'nombre y precio son obligatorios' })
    }
    const actualizado = service.actualizar(item.id, req.body)
    res.json(actualizado)
}

export function eliminar(req, res, next) {
    const item = service.buscarPorId(Number(req.params.id))
    if (!item) return res.status(404).json({ error: 'Producto no encontrado' })
    const eliminado = service.eliminar(item.id)
    res.json(eliminado)
}
