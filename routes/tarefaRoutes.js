const express = require('express');
const router = express.Router();
const TarefaController = require('../controllers/TarefaController');
// Tabela de Rotas:
// Método HTTP | URL | Função do Controller
// GET | / | listarTarefas
// GET | /:id | buscarTarefa
// POST | / | criarTarefa
// PUT | /:id | atualizarTarefa
// DELETE | /:id | removerTarefa
router.get('/', TarefaController.listarTarefas);
router.get('/:id', TarefaController.buscarTarefa);
router.post('/', TarefaController.criarTarefa);
router.put('/:id', TarefaController.atualizarTarefa);
router.delete('/:id', TarefaController.removerTarefa);

module.exports = router;