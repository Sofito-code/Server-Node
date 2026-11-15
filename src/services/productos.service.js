// por ahora en memoria: luego sera la base de datos
let productos = [{ id: 1, nombre: 'Mouse', precio: 45000 }]
let siguienteId = 2

export function listar({ categoria, precioMax } = {}) {
    let datos = productos
    if (categoria) datos = datos.filter(p => p.categoria === categoria)
    if (precioMax) datos = datos.filter(p => p.precio <= Number(precioMax))
    return datos
}

export function buscarPorId(id) {
    return productos.find(p => p.id === id)
}

export function crear(datos) {
    const nuevo = { id: siguienteId++, ...datos }
    productos.push(nuevo)
    return nuevo
}

export function eliminar(id) {
    const index = productos.findIndex(p => p.id === id)
    if (index === -1) return null
    return productos.splice(index, 1)[0]
}

export function actualizar(id, datos) {
    const item = buscarPorId(id)
    if (!item) return null
    Object.assign(item, datos)
    return item
}

