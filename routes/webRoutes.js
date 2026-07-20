const express = require('express');
const router = express.Router();
const TarefaWebController = require('../controllers/TarefaWebController');

router.get('/', TarefaWebController.listarTarefas);
router.get('/tarefas/novo', TarefaWebController.mostrarFormularioCriacao);
router.post('/tarefas', TarefaWebController.criarTarefa);
router.get('/tarefas/:id/editar', TarefaWebController.mostrarFormularioEdicao);
router.post('/tarefas/:id/editar', TarefaWebController.atualizarTarefa);
router.post('/tarefas/:id/remover', TarefaWebController.removerTarefa);

module.exports = router;
