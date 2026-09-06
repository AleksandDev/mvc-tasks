const fs = require('fs');
const path = require('path');

const caminhoArquivo = path.join(__dirname, '../data/tarefas.json');

function lerTarefas() {
    const tarefas = fs.readFileSync(caminhoArquivo, 'utf8');
    return JSON.parse(tarefas);
}

function salvarTarefas(tarefas) {
    fs.writeFileSync(caminhoArquivo, JSON.stringify(tarefas, null, 2));
}

function buscarTodas() {
    return lerTarefas();
}

function buscarPorId(id) {
    const tarefas = lerTarefas();
    return tarefas.find(tarefa => tarefa.id === Number(id));
}

function criar(dados) {
    const tarefas = lerTarefas();
    const novoId = tarefas.length > 0 ? Math.max(...tarefas.map(t => t.id)) +
        1 : 1;
    const novaTarefa = {
        id: novoId,
        titulo: dados.titulo,
        descricao: dados.descricao || '',
        concluida: Boolean(dados.concluida),
        criadaEm: new Date().toISOString()
    };
    tarefas.push(novaTarefa);
    salvarTarefas(tarefas);
    return novaTarefa;
}

function atualizar(id, dados) {
    const tarefas = lerTarefas();
    const indice = tarefas.findIndex(tarefa => tarefa.id === Number(id));

    if (indice === -1) return null;

    tarefas[indice] = { ...tarefas[indice], ...dados, id: Number(id) };
    salvarTarefas(tarefas);
    return tarefas[indice];
}

function remover(id) {
    const tarefas = lerTarefas();
    const tarefasFiltradas = tarefas.filter(tarefa => tarefa.id !== Number(id));

    if (tarefasFiltradas.length === tarefas.length) return false;

    salvarTarefas(tarefasFiltradas);
    return true;
}

module.exports = {
    buscarTodas,
    buscarPorId,
    criar,
    atualizar,
    remover
};