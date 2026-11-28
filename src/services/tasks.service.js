// por ahora en memoria: luego sera la base de datos
let tasks = [
    {
        "id": 1,
        "title": "Study React Router",
        "description": "Nested routes, Outlet, and useParams",
        "category": "Important",
        "completed": false,
    },
    {
        "id": 2,
        "title": "Complete the workshop",
        "description": "Task CRUD with create, edit, and delete",
        "category": "Urgent",
        "completed": false
    },
    {
        "id": 3,
        "title": "Deploy to Vercel",
        "description": "Remember the redirect rule to index.html",
        "category": "Priority",
        "completed": false
    }
]
let siguienteId = 4

export function listar({ category, completed } = {}) {
    let datos = tasks
    if (category) datos = datos.filter(p => p.category === category)
    if (completed) datos = datos.filter(p => p.completed === completed)
    return datos
}

export function buscarPorId(id) {
    return tasks.find(p => p.id === id)
}

export function crear(datos) {
    const nuevo = { id: siguienteId++, ...datos }
    nuevo.category = nuevo.category.charAt(0).toUpperCase() + nuevo.category.slice(1); // Primera letra mayuscula
    tasks.push(nuevo)
    return nuevo
}

export function eliminar(id) {
    const index = tasks.findIndex(p => p.id === id)
    if (index === -1) return null
    return tasks.splice(index, 1)[0]
}

export function actualizar(id, datos) {
    const item = buscarPorId(id)
    if (!item) return null
    datos.category = datos.category.charAt(0).toUpperCase() + datos.category.slice(1); // Primera letra mayuscula
    Object.assign(item, datos)
    return item
}