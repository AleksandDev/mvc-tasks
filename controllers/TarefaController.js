const TarefaModel = require('../models/TarefaModel');

function listarTarefas(req, res) {
    try {
        const tarefas = TarefaModel.buscarTodas();
        res.status(200).json({
            sucesso: true,
            quantidade: tarefas.length,
            dados: tarefas
        });
    } catch (error) {
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao listar tarefas'
        });
    }
}

function buscarTarefa(req, res) {
    try {
        const { id } = req.params; // Pega o ID da URL
        const tarefa = TarefaModel.buscarPorId(id);
        if (!tarefa) {
            return res.status(404).json({
                sucesso: false,
                mensagem: `Tarefa com ID ${id} não encontrada`
            });
        }
        res.status(200).json({ sucesso: true, dados: tarefa });
    } catch (erro) {
        res.status(500).json({
            sucesso: false, mensagem: 'Erro ao buscar tarefa'
        });
    }
}

function criarTarefa(req, res) {
    try {
        const { titulo, descricao } = req.body; // Pega os dados do corpo da requisição
        // Validação: o título é obrigatório
        if (!titulo) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'O campo "titulo" é obrigatório'
            });
        }
        const novaTarefa = TarefaModel.criar({
            titulo: titulo.trim(), descricao: descricao || ''
        });
        res.status(201).json({
            sucesso: true,
            mensagem: 'Tarefa criada com sucesso!',
            dados: novaTarefa
        });
    } catch (erro) {
        res.status(500).json({
            sucesso: false, mensagem: 'Erro ao criar tarefa', erro: erro.message
        });
    }
}

function atualizarTarefa(req, res) {
    try {
        const { id } = req.params;
        const dados = req.body;
        const tarefaAtualizada = TarefaModel.atualizar(id, dados);
        if (!tarefaAtualizada) {
            return res.status(404).json({
                sucesso: false,
                mensagem: `Tarefa com ID ${id} não encontrada`
            });
        }
        res.status(200).json({
            sucesso: true,
            mensagem: 'Tarefa atualizada com sucesso!',
            dados: tarefaAtualizada
        });
    } catch (erro) {
        res.status(500).json({ sucesso: false, mensagem: 'Erro ao atualizar tarefa', erro: erro.message });
    }
}

function removerTarefa(req, res) {
    try {
        const { id } = req.params;
        const removida = TarefaModel.remover(id);
        if (!removida) {
            return res.status(404).json({
                sucesso: false,
                mensagem: `Tarefa com ID ${id} não encontrada`
            });
        }
        res.status(200).json({
            sucesso: true,
            mensagem: `Tarefa com ID ${id} removida com sucesso!`
        });
    } catch (erro) {
        res.status(500).json({ sucesso: false, mensagem: 'Erro ao remover tarefa' });
    }
}

module.exports = { listarTarefas, buscarTarefa, criarTarefa, atualizarTarefa, removerTarefa };