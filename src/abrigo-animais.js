const animais = {
    Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
    Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
    Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
    Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
    Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
    Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
    Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
};
const brinquedosValidos = ["RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"];

// Função que valida se o animal não é inválido.
const validaNomeAnimal = (listaDeAnimais) => {
    const animalRepetido = listaDeAnimais.filter((intem, i) => listaDeAnimais.indexOf(intem) !== i);

    for (let i = 0; i < listaDeAnimais.length; i++) {
        const nomeAnimal = listaDeAnimais[i];
        if (animais[nomeAnimal] == undefined || animalRepetido.length > 0) {
            return false;
        }
    }
    return true;
};

// Função que valida se o brinquedos não é inválido.
const validaBrinquedos = (listaBrinquedosPessoa1, listaBrinquedosPessoa2) => {
    const brinquedoRepetido1 = listaBrinquedosPessoa1.filter(
        (intem, i) => listaBrinquedosPessoa1.indexOf(intem) !== i
    );
    const brinquedoRepetido2 = listaBrinquedosPessoa2.filter(
        (intem, i) => listaBrinquedosPessoa2.indexOf(intem) !== i
    );

    for (let i = 0; i < listaBrinquedosPessoa1.length; i++) {
        const nomeBrinquedo = listaBrinquedosPessoa1[i];
        if (!brinquedosValidos.includes(nomeBrinquedo) || brinquedoRepetido1.length > 0) {
            return false;
        }
    }

    for (let i = 0; i < listaBrinquedosPessoa2.length; i++) {
        const nomeBrinquedo = listaBrinquedosPessoa2[i];
        if (!brinquedosValidos.includes(nomeBrinquedo) || brinquedoRepetido2.length > 0) {
            return false;
        }
    }
    return true;
};

// Verifica se os brinquedos favoritos batem com os brinquedos de cada pessoa retornando se o mesmo está apto
const aptoAdotar = (brinquedosPessoa, brinquedosAnimal) => {
    let idx = 0;
    for (let brinquedo of brinquedosPessoa) {
        if (brinquedo === brinquedosAnimal[idx]) {
            idx++;
        }
        if (idx === brinquedosAnimal.length) {
            return true;
        }
    }
    return false;
};

const aplicarRegraGatos = (resultado) => {
    const brinquedosBloqueados = new Set();
    let gatoAdotado = false;

    return resultado.map((item) => {
        const [nomeAnimal, destino] = item.split(" - ");
        const animal = animais[nomeAnimal];

        if (destino === "pessoa 1" || destino === "pessoa 2") {
            // Se já existe gato adotado e este animal usa brinquedos bloqueados → abrigo
            const conflito = animal.brinquedos.some((b) => brinquedosBloqueados.has(b));
            if (conflito) {
                return `${nomeAnimal} - abrigo`;
            }

            // Se este animal é gato e ainda não havia gato → bloqueia seus brinquedos
            if (animal.tipo === "gato" && !gatoAdotado) {
                animal.brinquedos.forEach((b) => brinquedosBloqueados.add(b));
                gatoAdotado = true;
            }
        }

        return item;
    });
};

class AbrigoAnimais {
    encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
        // Trato os dados que são recebidos em String para array.
        const listaDeAnimais = ordemAnimais.split(",").sort();
        const listaBrinquedosPessoa1 = brinquedosPessoa1.split(",");
        const listaBrinquedosPessoa2 = brinquedosPessoa2.split(",");

        // Variável para ser implementada e depois usada para retorno.
        const retornoFinal = { lista: [] };

        // Condicionais para verificar se há erro nos dados passados e retornar o erro de acordo.
        if (!validaNomeAnimal(listaDeAnimais)) {
            return { erro: "Animal inválido" };
        }
        if (!validaBrinquedos(listaBrinquedosPessoa1, listaBrinquedosPessoa2)) {
            return { erro: "Brinquedo inválido" };
        }

        // Variáveis para auxiliar na lógica de limite de 3 adoções.
        let qntAdotadosPessoa1 = 0;
        let qntAdotadosPessoa2 = 0;

        // Loop que percorre todos os animais aplicando as regras de négocio para implementar a variável (retornoFinal)
        for (let i = 0; i < listaDeAnimais.length; i++) {
            const nomeAnimal = listaDeAnimais[i];
            const pessoa1Apta = aptoAdotar(listaBrinquedosPessoa1, animais[nomeAnimal].brinquedos);
            const pessoa2Apta = aptoAdotar(listaBrinquedosPessoa2, animais[nomeAnimal].brinquedos);

            if ((pessoa1Apta && pessoa2Apta) || (!pessoa1Apta && !pessoa2Apta)) {
                retornoFinal.lista.push(`${nomeAnimal} - abrigo`);
            }

            if (pessoa1Apta && !pessoa2Apta && qntAdotadosPessoa1 < 3) {
                retornoFinal.lista.push(`${nomeAnimal} - pessoa 1`);
                qntAdotadosPessoa1++;
            } else if (qntAdotadosPessoa1 == 3) {
                retornoFinal.lista.push(`${nomeAnimal} - abrigo`);
            }

            if (!pessoa1Apta && pessoa2Apta && qntAdotadosPessoa2 < 3) {
                retornoFinal.lista.push(`${nomeAnimal} - pessoa 2`);
                qntAdotadosPessoa2++;
            } else if (qntAdotadosPessoa2 == 3) {
                retornoFinal.lista.push(`${nomeAnimal} - abrigo`);
            }
        }

        // Confere se a pessoa adotou outro animal para verificar se a regra de negócio muda para o animal "Loco"
        if (retornoFinal.lista.includes("Loco - abrigo")) {
            const pessoa1AdotouOutro = retornoFinal.lista.some((item) => item.includes("pessoa 1"));
            const pessoa2AdotouOutro = retornoFinal.lista.some((item) => item.includes("pessoa 2"));
            const pessoa1AptoSemOrdem = ["SKATE", "RATO"].every((valor) =>
                listaBrinquedosPessoa1.includes(valor)
            );
            const pessoa2AptoSemOrdem = ["SKATE", "RATO"].every((valor) =>
                listaBrinquedosPessoa2.includes(valor)
            );

            if (pessoa1AptoSemOrdem && pessoa2AptoSemOrdem) {
            } else if (pessoa1AdotouOutro && pessoa1AptoSemOrdem && qntAdotadosPessoa1 < 3) {
                retornoFinal.lista[retornoFinal.lista.indexOf("Loco - abrigo")] = "Loco - pessoa 1";
                qntAdotadosPessoa1++;
            } else if (pessoa2AdotouOutro && pessoa2AptoSemOrdem && qntAdotadosPessoa2 < 3) {
                retornoFinal.lista[retornoFinal.lista.indexOf("Loco - abrigo")] = "Loco - pessoa 2";
                qntAdotadosPessoa2++;
            }
        }

        // Chamando a função para aplicar a regra dos Gatos
        retornoFinal.lista = aplicarRegraGatos(retornoFinal.lista);

        return retornoFinal;
    }
}

export { AbrigoAnimais as AbrigoAnimais };
