import { Router } from 'express';

import {
  listarLivros,
  buscarLivroPorId,
  cadastrarLivro,
  atualizarLivro,
  removerLivro
} from '../controllers/livroController.js';

const router = Router();

router.get('/', listarLivros);

router.get('/:id', buscarLivroPorId);

router.post('/', cadastrarLivro);

router.put('/:id', atualizarLivro);

router.delete('/:id', removerLivro);

export default router;