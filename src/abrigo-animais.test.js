import { AbrigoAnimais } from "./abrigo-animais";

describe("Abrigo de Animais", () => {
    test("Deve rejeitar animal inválido ou duplicado", () => {
        const resultado = new AbrigoAnimais().encontraPessoas("CAIXA,RATO", "RATO,BOLA", "Lulu");
        expect(resultado.erro).toBe("Animal inválido");
        expect(resultado.lista).toBeFalsy();
    });

    test("Deve rejeitar brinquedo inválido ou duplicado", () => {
        const resultado = new AbrigoAnimais().encontraPessoas("CAIXA,CAIXA", "RATO,BOLA", "Fofo");
        expect(resultado.erro).toBe("Brinquedo inválido");
        expect(resultado.lista).toBeFalsy();
    });

    test("Deve encontrar pessoa para um animal", () => {
        const resultado = new AbrigoAnimais().encontraPessoas(
            "RATO,BOLA",
            "RATO,NOVELO",
            "Rex,Fofo"
        );
        expect(resultado.lista[0]).toBe("Fofo - abrigo");
        expect(resultado.lista[1]).toBe("Rex - pessoa 1");
        expect(resultado.lista.length).toBe(2);
        expect(resultado.erro).toBeFalsy();
    });

    test("Deve encontrar pessoa para um animal intercalando brinquedos", () => {
        const resultado = new AbrigoAnimais().encontraPessoas(
            "BOLA,LASER",
            "BOLA,NOVELO,RATO,LASER",
            "Mimi,Fofo,Rex,Bola"
        );

        expect(resultado.lista[0]).toBe("Bola - abrigo");
        expect(resultado.lista[1]).toBe("Fofo - pessoa 2");
        expect(resultado.lista[2]).toBe("Mimi - abrigo");
        expect(resultado.lista[3]).toBe("Rex - abrigo");
        expect(resultado.lista.length).toBe(4);
        expect(resultado.erro).toBeFalsy();
    });

    test("Loco deve ser adotado sem considerar posição dos brinquedos por ter companhia", () => {
        const resultado = new AbrigoAnimais().encontraPessoas(
            "LASER,RATO,BOLA,SKATE",
            "NOVELO,RATO",
            "Rex,Bebe,Loco,Bola"
        );

        expect(resultado.lista[0]).toBe("Bebe - pessoa 1");
        expect(resultado.lista[1]).toBe("Bola - abrigo");
        expect(resultado.lista[2]).toBe("Loco - pessoa 1");
        expect(resultado.lista[3]).toBe("Rex - pessoa 1");
        expect(resultado.lista.length).toBe(4);
        expect(resultado.erro).toBeFalsy();
    });

    test("Deve verificar a regra de gatos não dividem brinquedos", () => {
        const resultado = new AbrigoAnimais().encontraPessoas(
            "CAIXA,NOVELO,BOLA,SKATE",
            "RATO,BOLA,LASER",
            "Mimi,Rex,Zero,Bola"
        );

        expect(resultado.lista[0]).toBe("Bola - pessoa 1");
        expect(resultado.lista[1]).toBe("Mimi - pessoa 2");
        expect(resultado.lista[2]).toBe("Rex - abrigo");
        expect(resultado.lista[3]).toBe("Zero - abrigo");
        expect(resultado.lista.length).toBe(4);
        expect(resultado.erro).toBeFalsy();
    });
});
