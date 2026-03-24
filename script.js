window.onload = () => {
    renderizar();
}

function pegarTarefas() {
    return JSON.parse(localStorage.getItem("tarefas")) || [];
}

function salvarTarefas(tarefas) {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function adicionarTarefa() {
    const input = document.getElementById("inputTarefa");
    const texto = input.value.trim();

    if (texto === "") return;

    const tarefas = pegarTarefas();

    tarefas.push({
        texto: texto,
        status: "todo"
    });

    salvarTarefas(tarefas);
    input.value = "";
    renderizar();
}

function renderizar() {
    const tarefas = pegarTarefas();

    document.getElementById("todo").innerHTML = "";
    document.getElementById("doing").innerHTML = "";
    document.getElementById("done").innerHTML = "";

    tarefas.forEach((tarefa, index) => {
        const card = document.createElement("div");
        card.className = "tarefa";

        const texto = document.createElement("span");
        texto.textContent = tarefa.texto;

        const botoes = document.createElement("div");

        if (tarefa.status !== "todo") {
            const voltar = document.createElement("button");
            voltar.textContent = "⬅";
            voltar.onclick = () => mudarStatus(index, "voltar");
            botoes.appendChild(voltar);
        }

        if (tarefa.status !== "done") {
            const avancar = document.createElement("button");
            avancar.textContent = "➡";
            avancar.onclick = () => mudarStatus(index, "avancar");
            botoes.appendChild(avancar);
        }

        const excluir = document.createElement("button");
        excluir.textContent = "❌";
        excluir.onclick = () => removerTarefa(index);

        botoes.appendChild(excluir);

        card.appendChild(texto);
        card.appendChild(botoes);

        document.getElementById(tarefa.status).appendChild(card);
    });
}

function mudarStatus(index, direcao) {
    const tarefas = pegarTarefas();

    if (direcao === "avancar") {
        if (tarefas[index].status === "todo") tarefas[index].status = "doing";
        else if (tarefas[index].status === "doing") tarefas[index].status = "done";
    }

    if (direcao === "voltar") {
        if (tarefas[index].status === "done") tarefas[index].status = "doing";
        else if (tarefas[index].status === "doing") tarefas[index].status = "todo";
    }

    salvarTarefas(tarefas);
    renderizar();
}

function removerTarefa(index) {
    const tarefas = pegarTarefas();
    tarefas.splice(index, 1);
    salvarTarefas(tarefas);
    renderizar();
}

function limparTudo() {
    localStorage.removeItem("tarefas");
    renderizar();
}