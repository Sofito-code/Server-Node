import { Router } from 'express'
import * as ctrl from '../controllers/tasks.controller.js'

const router = Router()

router.get('/', ctrl.listar)         // GET  /tasks
router.get('/:id', ctrl.obtener)     // GET  /tasks/7
router.post('/', ctrl.crear)         // POST /tasks
router.put('/:id', ctrl.actualizar)  // PUT  /tasks/7
router.delete('/:id', ctrl.eliminar) // DELETE /tasks/7

export default router