if(sessionStorage.getItem("logado") !== "true"){
window.location.href = "index.html";
}   
   
   
   
   if (document.getElementById("gradeDestaques")) {
        const gradeDestaques = document.getElementById("gradeDestaques");
        const pesquisar = document.getElementById("pesquisar");
        const gradeHomebrews = document.getElementById("gradeHomebrews");
        const contadorHomebrews = document.getElementById("contadorHomebrews");
        const btnConfiguracoes = document.getElementById("btnConfiguracoes");
        const opcoesConfiguracoes = document.getElementById("opcoesConfiguracoes");

        const personagens = [
            {
                nome: "Kitsune",
                imagem: "imagens/kitsune.jpg",
                alt: "Kitsune",
                link: "https://homebrewery.naturalcrit.com/share/4x32Zn_erk5H",
                descricao: " d8 de vida, Uma criatura mística inspirada nas raposas espirituais com a capacidade de adaptar poderes de inúmeras ramificações desde o arcano ao divino, com suas caudas crescentes."
            },
            {
                nome: "Arcanista",
                imagem: "imagens/arcanista.webp",
                alt: "Arcanista",
                link:"https://homebrewery.naturalcrit.com/share/z0FZ_178OrCt",
                descricao: "d6 de vida, um conjurador completo que manipula seu próprio corpo como se fosse magia para adaptar novos fenômenos a qualquer momento."

            },
            {
                nome: "Necromante",
                imagem: "imagens/necromante.webp",
                alt: "Necromante",
                link:"https://homebrewery.naturalcrit.com/share/KpEG8OV-t-3b",
                descricao: "d6 de vida, um mestre das artes sombrias e dos mortos-vivos, capaz de criar exércitos de zumbis e manipular o limiar da vida e da morte."
            },
            {
                nome: "Mago Vermelho",
                imagem: "imagens/mago vermelho.jpg",
                alt: "Mago Vermelho",
                link:"https://homebrewery.naturalcrit.com/share/wqmDIebQcE_R",
                descricao: "d8 de vida, um conjurador de 2/3 que usa a magia e manipula o equilíbrio entre o caos e a ordem, canalizando sua mana para criar efeitos devastadores."
            },
            {
                nome: "Mago Azul",
                imagem: "imagens/mago azul.jpg",
                alt: "Mago Azul",
                link:"https://homebrewery.naturalcrit.com/share/GxHh-t7DoSIV",
                descricao: "d10 de vida, um combatente poderoso que usurpa as capacidades de monstros e as usa contra eles"
            },
            {
                nome: "Encantador de Lâminas",
                imagem: "imagens/encantador de laminas.jpg",
                alt: "Encantador de Lâminas",
                link:"https://homebrewery.naturalcrit.com/share/sD3NnHXhZPey",
                descricao: "d10 de vida, um combatente poderoso cuja lâmina é uma extensão de sua própria existência, a encantando com seus poderes."
            },

            {
                nome: "Devello",
                imagem: "imagens/devello.jpg",
                alt: "Devello",
                link:"https://homebrewery.naturalcrit.com/share/zUmcg1FZJBqP",
                descricao: "Os devellos, uma raça monstro vinda direto de Allyra para recriar o próprio conceito de poder!"
            },

            {
                nome:"Dragão",
                imagem: "imagens/dragao.jpg",
                alt: "Dragão",
                link:"https://homebrewery.naturalcrit.com/share/RZuW4HH9WACP",
                descricao: "d12 de vida, um meio conjurador baseado nas criaturas lendárias que tomam conta dos céus, da terra e dos mares"
            },

            {
                nome:"azure",
                imagem: "imagens/azure.jpg",
                alt: "Azure",
                link:"https://homebrewery.naturalcrit.com/share/CUqb9_tRxM7q",
                descricao: "d8 de vida, um conjurador criado a partir do conceito do próprio arcano, fundido em um corpo"
            },

            {
                nome:"blank",
                imagem: "imagens/blank.jpg",    
            alt: "Blank",
            link:"https://homebrewery.naturalcrit.com/share/dVPme5WCRwnw",
            descricao: "Uma página em branco para criar novas possibilidades."
            }
            


        ];

const homebrewsSalvas = JSON.parse(
    localStorage.getItem("homebrews") || "[]"
); 
const personagensCompletos = [...personagens, ...homebrewsSalvas];
const disponiveis = [...personagensCompletos];
const destaques = [];

while (destaques.length < 3 && disponiveis.length > 0) {
    const indiceAleatorio = Math.floor(
        Math.random() * disponiveis.length
    );

    const personagemSorteado =
        disponiveis.splice(indiceAleatorio, 1)[0];

    destaques.push(personagemSorteado);
}
        const biblioteca = personagensCompletos.filter(personagem =>
            !destaques.includes(personagem)
        );

        function criarCarta(personagem) {
            const link = document.createElement("a");

            link.classList.add("classe");
            link.href = personagem.link || "#";
            link.setAttribute("aria-label", `Abrir ${personagem.nome}`);

            link.innerHTML = `
                <span>${personagem.nome}</span>
                <img
                    src="${personagem.imagem}"
                    alt="${personagem.alt}"
                    onerror="this.src='imagens/cenario.png'; this.alt='Imagem indisponível'"
                >
            `;

            const descricao = document.createElement("p");
            descricao.classList.add("descricao");
            descricao.textContent = personagem.descricao || "Sem descrição disponível.";
            link.appendChild(descricao);

            return link;
        }

        function criarDestaques(lista) {
            gradeDestaques.innerHTML = "";

            lista.forEach(personagem => {
                gradeDestaques.appendChild(criarCarta(personagem));
            });
        }

        function criarBiblioteca(lista) {
            gradeHomebrews.innerHTML = "";
            contadorHomebrews.textContent = `${lista.length} ${lista.length === 1 ? "homebrew encontrada" : "homebrews encontradas"}`;

            if (lista.length === 0) {
                gradeHomebrews.innerHTML = '<p class="sem-resultados">Nenhuma homebrew encontrada.</p>';
                return;
            }

            lista.forEach(personagem => {
                const carta = criarCarta(personagem);
                carta.classList.add("carta-biblioteca");
                gradeHomebrews.appendChild(carta);
            });
        }

        pesquisar.addEventListener("input", () => {
            const texto = pesquisar.value.toLowerCase().trim();
            const resultados = biblioteca.filter(personagem =>
                personagem.nome.toLowerCase().includes(texto)
            );

            criarBiblioteca(resultados);
        });

        btnConfiguracoes.addEventListener("click", () => {
            const aberto = btnConfiguracoes.getAttribute("aria-expanded") === "true";

            btnConfiguracoes.setAttribute("aria-expanded", String(!aberto));
            opcoesConfiguracoes.hidden = aberto;
        });

        criarDestaques(destaques);
        criarBiblioteca(biblioteca);
} 




else {
        const formHomebrew = document.getElementById("formHomebrew");
        const imageUpload = document.getElementById("imageUpload");
        const nomeInput = document.getElementById("nome");
        const linkInput = document.getElementById("link");
        const descricaoInput = document.getElementById("descricao");
        const mensagemCadastro = document.getElementById("mensagemCadastro");

        formHomebrew.addEventListener("submit", evento => {
            evento.preventDefault();

            const arquivo = imageUpload.files[0];

            if (!arquivo || !arquivo.type.startsWith("image/")) {
                mensagemCadastro.textContent = "Escolha uma imagem válida.";
                return;
            }

            const leitor = new FileReader();

            leitor.addEventListener("load", () => {
                const homebrewsSalvas = JSON.parse(
                    localStorage.getItem("homebrews") || "[]"
                );

                homebrewsSalvas.push({
                    nome: nomeInput.value.trim(),
                    imagem: leitor.result,
                    alt: nomeInput.value.trim(),
                    link: linkInput.value.trim(),
                    descricao: descricaoInput.value.trim()
                });

                localStorage.setItem(
                    "homebrews",
                    JSON.stringify(homebrewsSalvas)
                );

                mensagemCadastro.textContent = "Homebrew salva com sucesso!";
                formHomebrew.reset();
            });

            leitor.readAsDataURL(arquivo);
        });
}