import mongoose from "mongoose"

// Valores permitidos para category (una sola fuente de verdad)
export const CATEGORIAS = ["Important", "Urgent", "Priority"]

// "urgent", "URGENT" o " urgent " -> "Urgent" (antes de validar el enum)
const normalizarCategoria = (v) => {
    if (typeof v !== "string") return v
    const t = v.trim().toLowerCase()
    return t.charAt(0).toUpperCase() + t.slice(1)
}

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "El título es obligatorio"],
            trim: true,
            minlength: [3, "El título debe tener al menos 3 caracteres"],
            maxlength: [100, "El título no puede superar 100 caracteres"],
        },
        description: {
            type: String,
            trim: true,
            maxlength: [500, "La descripción no puede superar 500 caracteres"],
            default: "",
        },
        category: {
            type: String,
            required: [true, "La categoría es obligatoria"],
            enum: {
                values: CATEGORIAS,
                message: "La categoría debe ser: " + CATEGORIAS.join(", "),
            },
            default: "Important",
            set: normalizarCategoria,
        },
        completed: {
            type: Boolean,
            required: [true, "El estado es obligatorio"],
            default: false,
        },
    },
    {
        collection: "tasks",   // nombre exacto de la colección en MongoDB
        timestamps: true,      // createdAt y updatedAt automáticos
        versionKey: false,     // quita el campo __v
        strict: "throw",       // opcional: error si el body trae campos que no están en el schema
    }
)

// Índice útil si filtras seguido por categoría y estado
taskSchema.index({ category: 1, completed: 1 })

export default mongoose.model("Task", taskSchema)