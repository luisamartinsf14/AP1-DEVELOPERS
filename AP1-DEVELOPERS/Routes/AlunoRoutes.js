
import { Router } from 'express';

import {
    listarAlunos,
    buscarPorTurma,
    calcularMedias,
    buscarPorRa,
    cadastrarAluno,
    atualizarAluno,
    excluirAluno
} from 
'../Controller/AlunoController.js';

// to criando essa rota para cada função do controller, e exportando o router para poder usar no app.js
const router = Router();

router.get('/', listarAlunos);
router.get('/turma/:turma', buscarPorTurma);
router.get('/media', calcularMedias);
router.get('/:ra', buscarPorRa);
router.post('/', cadastrarAluno);
router.put('/:ra', atualizarAluno);
router.delete('/:ra', excluirAluno);

export default router;
