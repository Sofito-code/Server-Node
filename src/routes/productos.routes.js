import { Router } from 'express'
import * as ctrl from '../controllers/productos.controller.js'

const router = Router()

router.get('/', ctrl.listar)         // GET  /productos
router.get('/:id', ctrl.obtener)     // GET  /productos/7
router.post('/', ctrl.crear)         // POST /productos
router.put('/:id', ctrl.actualizar)  // PUT  /productos/7
router.delete('/:id', ctrl.eliminar) // DELETE /productos/7

export default router
