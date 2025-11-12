
import { Router } from 'express';
import ProdutoController from '../controllers/ProdutoController.js';

const router = Router();
const controller = new ProdutoController();

router.get('/', controller.listarTodos.bind(controller));
router.get('/:id', controller.buscarPorId.bind(controller));
router.post('/', controller.criar.bind(controller));
router.put('/:id', controller.atualizar.bind(controller));
router.delete('/:id', controller.deletar.bind(controller));

export default router;
