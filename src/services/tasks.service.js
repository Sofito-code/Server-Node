import mongoose from "mongoose"
import Task from "../models/task.js"

export async function listar({ category, completed } = {}) {
    const filtro = {}
    if (category) filtro.category = category
    // en la query string llega "true" / "false" (texto), no booleano
    if (completed !== undefined) filtro.completed = completed === true || completed === "true"
    return Task.find(filtro)
}

export async function buscarPorId(id) {
    if (!mongoose.isValidObjectId(id)) return null
    return Task.findById(id)
}

//Si desde el cliente alguien manda _id en el body, podría intentar forzar un id o modificarlo. Para evitarlo, tomar solo los campos permitidos
export async function crear({ title, description, category, completed }) {
    return Task.create({ title, description, category, completed })
}

//Si desde el cliente alguien manda _id en el body, podría intentar forzar un id o modificarlo. Para evitarlo, tomar solo los campos permitidos
export async function actualizar(id, { title, description, category, completed }) {
    if (!mongoose.isValidObjectId(id)) return null
    return Task.findByIdAndUpdate(
        id,
        { title, description, category, completed },
        { new: true, runValidators: true }
    )
}

export async function eliminar(id) {
    if (!mongoose.isValidObjectId(id)) return null
    return Task.findByIdAndDelete(id)
}