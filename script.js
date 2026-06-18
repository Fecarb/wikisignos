const signos = {

    "aries": {
        imagem: "imagens/aries.jpg",
        descricao: "Áries é conhecido por sua coragem, energia e espírito de liderança."
    },

    "touro": {
        imagem: "imagens/touro.jpg",
        descricao: "Touro valoriza estabilidade, conforto e determinação."
    },

    "gemeos": {
        imagem: "imagens/gemeos.jpg",
        descricao: "Gêmeos é comunicativo, curioso e versátil."
    },

    "cancer": {
        imagem: "imagens/cancer.jpg",
        descricao: "Câncer é sensível, protetor e muito ligado à família."
    },

    "leao": {
        imagem: "imagens/leao.jpg",
        descricao: "Leão possui carisma, criatividade e autoconfiança."
    },

    "virgem": {
        imagem: "imagens/virgem.jpg",
        descricao: "Virgem é organizado, observador e detalhista."
    },

    "libra": {
        imagem: "imagens/libra.jpg",
        descricao: "Libra busca equilíbrio, beleza e harmonia."
    },

    "escorpiao": {
        imagem: "imagens/escorpiao.jpg",
        descricao: "Escorpião é intenso, determinado e misterioso."
    },

    "sagitario": {
        imagem: "imagens/sagitario.jpg",
        descricao: "Sagitário ama aventuras, liberdade e conhecimento."
    },

    "capricornio": {
        imagem: "imagens/capricornio.jpg",
        descricao: "Capricórnio é disciplinado, responsável e ambicioso."
    },

    "aquario": {
        imagem: "imagens/aquario.jpg",
        descricao: "Aquário é inovador, independente e criativo."
    },

    "peixes": {
        imagem: "imagens/peixes.jpg",
        descricao: "Peixes é intuitivo, sonhador e empático."
    }

};

function buscarSigno() {

    let pesquisa = document
        .getElementById("pesquisa")
        .value
        .toLowerCase()
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    let resultado = document.getElementById("resultado");

    if (signos[pesquisa]) {

        resultado.innerHTML = `
            <h2>${pesquisa.toUpperCase()}</h2>

            <img src="${signos[pesquisa].imagem}" alt="${pesquisa}">

            <p>${signos[pesquisa].descricao}</p>
        `;

    } else {

        resultado.innerHTML = `
            <h2>Signo não encontrado</h2>

            <p>
                Digite um dos 12 signos do zodíaco.
            </p>
        `;
    }
}