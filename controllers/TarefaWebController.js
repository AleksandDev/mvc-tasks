const TarefaModel = require('../models/TarefaModel');

function formatarData(data) {
    if (!data) return 'Sem data';

    try {
        return new Date(data).toLocaleString('pt-BR', {
            dateStyle: 'short',
            timeStyle: 'short'
        });
    } catch (error) {
        return data;
    }
}

function listarTarefas(req, res) {
    const tarefas = TarefaModel.buscarTodas();
    res.render('index', {
        title: 'Minhas Tarefas',
        tarefas,
        formatarData
    });
}

function mostrarFormularioCriacao(req, res) {
    res.render('form', {
        title: 'Nova tarefa',
        tarefa: null,
        action: '/tarefas',
        modo: 'criar',
        erro: null,
        formatarData
    });
}

function mostrarFormularioEdicao(req, res) {
    const tarefa = TarefaModel.buscarPorId(req.params.id);

    if (!tarefa) {
        return res.status(404).render('error', {
            title: 'Tarefa não encontrada',
            message: 'A tarefa que você tentou editar não existe.'
        });
    }

    res.render('form', {
        title: 'Editar tarefa',
        tarefa,
        action: `/tarefas/${tarefa.id}/editar`,
        modo: 'editar',
        erro: null,
        formatarData
    });
}

function criarTarefa(req, res) {
    const titulo = typeof req.body.titulo === 'string' ? req.body.titulo.trim() : '';
    const descricao = typeof req.body.descricao === 'string' ? req.body.descricao.trim() : '';

    if (!titulo) {
        return res.status(400).render('form', {
            title: 'Nova tarefa',
            tarefa: {
                titulo: req.body.titulo || '',
                descricao,
                concluida: req.body.concluida === 'on'
            },
            action: '/tarefas',
            modo: 'criar',
            erro: 'O título é obrigatório.',
            formatarData
        });
    }

    const novaTarefa = TarefaModel.criar({
        titulo,
        descricao,
        concluida: req.body.concluida === 'on'
    });

    res.redirect('/');
}

function atualizarTarefa(req, res) {
    const tarefa = TarefaModel.buscarPorId(req.params.id);

    if (!tarefa) {
        return res.status(404).render('error', {
            title: 'Tarefa não encontrada',
            message: 'Não foi possível atualizar a tarefa informada.'
        });
    }

    const titulo = typeof req.body.titulo === 'string' ? req.body.titulo.trim() : '';

    if (!titulo) {
        return res.status(400).render('form', {
            title: 'Editar tarefa',
            tarefa: {
                ...tarefa,
                titulo: req.body.titulo || '',
                descricao: req.body.descricao || '',
                concluida: req.body.concluida === 'on'
            },
            action: `/tarefas/${tarefa.id}/editar`,
            modo: 'editar',
            erro: 'O título é obrigatório.',
            formatarData
        });
    }

    TarefaModel.atualizar(req.params.id, {
        titulo,
        descricao: req.body.descricao || '',
        concluida: req.body.concluida === 'on'
    });

    res.redirect('/');
}

function removerTarefa(req, res) {
    TarefaModel.remover(req.params.id);
    res.redirect('/');
}

module.exports = {
    listarTarefas,
    mostrarFormularioCriacao,
    mostrarFormularioEdicao,
    criarTarefa,
    atualizarTarefa,
    removerTarefa
};
