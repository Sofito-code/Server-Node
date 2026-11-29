import * as service from '../services/tasks.service.js'

export async function listar(req, res) {
    const datos = await service.listar(req.query)
    res.json({ total: datos.length, data: datos, status: 200 })
}

export async function obtener(req, res) {
    const item = await service.buscarPorId(req.params.id) //Antes teniamos Number(req.params.id) pero ahora es un string (ObjectId) de mongoDB
    if (!item) return res.status(404).json({ message: 'Tarea no encontrada', status: 404 })
    res.json(item)
}

export async function crear(req, res) {
    let nuevo;
    try {
        nuevo = await service.crear(req.body)
    }
    // ahora la validación de los campos se hace en el service usando el schema, no en el controller
    catch (error) {
        if (error.name === "ValidationError") {
            const errores = Object.values(error.errors).map(e => e.message)
            return res.status(400).json({ errores })
        }
        res.status(500).json({ message: error.message })
    }
    res.status(201).json({ data: nuevo, status: 201 })
}

export async function actualizar(req, res) {
    const item = await service.buscarPorId(req.params.id) //Antes teniamos Number(req.params.id) pero ahora es un string (ObjectId) de mongoDB
    if (!item) return res.status(404).json({ message: 'Tarea no encontrada', status: 404 })

    let actualizado;
    try {
        actualizado = await service.actualizar(item.id, req.body)
    }
    // ahora la validación de los campos se hace en el service usando el schema, no en el controller
    catch (error) {
        if (error.name === "ValidationError") {
            const errores = Object.values(error.errors).map(e => e.message)
            return res.status(400).json({ errores })
        }
        res.status(500).json({ message: error.message })
    }
    res.status(200).json({ data: actualizado, status: 200 })
}

export async function eliminar(req, res) {
    const item = await service.buscarPorId(req.params.id) //Antes teniamos Number(req.params.id) pero ahora es un string (ObjectId) de mongoDB
    if (!item) return res.status(404).json({ message: 'Tarea no encontrada', status: 404 })
    const eliminado = await service.eliminar(item.id)
    res.status(204).json({ data: eliminado, status: 204 })
}
