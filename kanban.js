const input = document.getElementById("addfazer");
const botao = document.getElementById("btnAdicionar");

let tarefas = [];

// =======================
// CARREGAR LOCAL STORAGE
// =======================
function carregarStorage() {
    const dados = localStorage.getItem("tarefas");

    if (dados) {
        tarefas = JSON.parse(dados);
    }
}

// =======================
// SALVAR LOCAL STORAGE
// =======================
function salvarStorage() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// =======================
// RENDERIZAR TELA
// =======================
function renderizar() {

    document.querySelector("#afazer .tarefas").innerHTML = "";
    document.querySelector("#fazendo .tarefas").innerHTML = "";
    document.querySelector("#concluido .tarefas").innerHTML = "";

    tarefas.forEach((tarefa) => {

        const card = document.createElement("div");
        card.classList.add("card");

        const acoes = document.createElement("div");
        acoes.classList.add("acoes");

        const texto = document.createElement("span");
        texto.textContent = tarefa.texto;
        texto.classList.add("texto")

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.classList.add("btnEx");

        btnExcluir.addEventListener("click", () => {

            tarefas = tarefas.filter(t => t.id !== tarefa.id);

            salvarStorage();
            renderizar();

        });

        acoes.appendChild(btnExcluir);

        card.appendChild(texto);
        card.appendChild(acoes);

        // =======================
        // STATUS
        // =======================

        if (tarefa.status == "afazer") {

            const btn = document.createElement("button");

            btn.textContent = "Fazer";
            btn.classList.add("btnFa");

            btn.addEventListener("click", () => {

                tarefa.status = "fazendo";

                salvarStorage();
                renderizar();

            });

            acoes.appendChild(btn);

            card.appendChild(acoes);

            document
                .querySelector("#afazer .tarefas")
                .appendChild(card);

        }

        else if (tarefa.status === "fazendo") {

            const btn = document.createElement("button");

            btn.classList.add("btncon")

            btn.textContent = "Concluir";

            btn.addEventListener("click", () => {

                tarefa.status = "concluido";

                salvarStorage();
                renderizar();

            });

            acoes.appendChild(btn)

            card.appendChild(acoes);

            document
                .querySelector("#fazendo .tarefas")
                .appendChild(card);

        }

        else {

            document
                .querySelector("#concluido .tarefas")
                .appendChild(card);

        }

    });

}

// =======================
// ADICIONAR TAREFA
// =======================
function adicionarTarefa() {

    const valor = input.value.trim();

    if (valor === "") {
        return;
    }

    tarefas.push({

        id: Date.now(),

        texto: valor,

        status: "afazer"

    });

    salvarStorage();

    renderizar();

    input.value = "";

}

// =======================
// EVENTOS
// =======================

botao.addEventListener("click", adicionarTarefa);

input.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        adicionarTarefa();

    }

});

// =======================
// INÍCIO
// =======================

carregarStorage();

renderizar();