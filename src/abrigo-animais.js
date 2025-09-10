class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex:{ especie: "cão", brinquedosFavoritos: ["RATO", "BOLA"]},
      Mimi:{ especie: "gato", brinquedosFavoritos: ["BOLA", "LASER"]},
      Fofo:{ especie: "gato", brinquedosFavoritos: ["BOLA", "RATO", "LASER"]},
      Zero:{ especie: "gato", brinquedosFavoritos: ["RATO", "BOLA"]},
      Bola:{ especie: "cão", brinquedosFavoritos: ["CAIXA", "NOVELO"]},
      Bebe:{ especie: "cão", brinquedosFavoritos: ["LASER", "RATO", "BOLA"]},
      Loco:{ especie: "jabuti", brinquedosFavoritos: ["SKATE", "RATO"] }
    };
    this.brinquedos = ["RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"];
  }

  satisfazOrdem(brinquedosDaPessoa, preferenciasOrdem) {
    let ordem = 0;
    for (let i = 0; i< brinquedosDaPessoa.length; i++) {
      if (brinquedosDaPessoa[i] === preferenciasOrdem[ordem]) {
        ordem++;
        if (ordem === preferenciasOrdem.length) return true;
      }
    }
    return false;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const brinquedosP1 = brinquedosPessoa1.split(',');
    const brinquedosP2 = brinquedosPessoa2.split(',');
    const animaisArray = ordemAnimais.split(',');

    for (let i = 0; i < animaisArray.length; i++) {
      const nomeAnimal = animaisArray[i];
      if (!this.animais[nomeAnimal]) {
        return { erro:  "Animal inválido" };
      }
    }
    if (new Set(animaisArray).size !== animaisArray.length) {
      const animaisDuplicados = animaisArray.filter((animal, index) => 
        animaisArray.indexOf(animal) !== index
      );
      return { erro:"Animal inválido" };
    }
 //validação p1
    for (let i = 0; i < brinquedosP1.length; i++) {
      if (!this.brinquedos.includes(brinquedosP1[i])) {
        return { erro: "brinquedo invalido" };
      }
    }
//p2
    for (let i = 0; i < brinquedosP2.length; i++) {
      if (!this.brinquedos.includes(brinquedosP2[i])) {
        return { erro:"brinquedo invalido" };
      }
    }
//validacao duplicatas
    const brinquedosDuplicadosP1 = brinquedosP1.filter((brinquedo, index) => 
      brinquedosP1.indexOf(brinquedo) !== index
    );
    const brinquedosDuplicadosP2 = brinquedosP2.filter((brinquedo, index) => 
      brinquedosP2.indexOf(brinquedo) !==index
    );

    if (brinquedosDuplicadosP1.length > 0) {
      return { erro: "brinquedo inválido" };
    }
    if (brinquedosDuplicadosP2.length > 0) {
      return { erro:"brinquedo invalido" };
    }
    const resultado = [];
    const animaisAdotadosP1 = [];
    const animaisAdotadosP2 = [];

    for (let i = 0; i < animaisArray.length; i++) {
      const nomeAnimal = animaisArray[i];
      const animal = this.animais[nomeAnimal];
      const preferencias = animal.brinquedosFavoritos;

     //loco
      if (nomeAnimal === "Loco") {
        const temOutros = animaisArray.some(animal => animal !== "Loco");
        
        if (temOutros && (animaisAdotadosP1.length < 3 || animaisAdotadosP2.length < 3)) {
          if (animaisAdotadosP1.length < 3) {
            animaisAdotadosP1.push(nomeAnimal);
            resultado.push(`${nomeAnimal} - pessoa 1`);
          } else {
            animaisAdotadosP2.push(nomeAnimal);
            resultado.push(`${nomeAnimal} - pessoa 2`);
          }
        } else {
          resultado.push(`${nomeAnimal} - abrigo`);
        }
        continue;
      }
      const p1Satisfaz = this.satisfazOrdem(brinquedosP1, preferencias);
      const p2Satisfaz = this.satisfazOrdem(brinquedosP2, preferencias);

      if (p1Satisfaz && p2Satisfaz) {
        resultado.push(`${nomeAnimal} - abrigo`);
      } else if (p1Satisfaz && animaisAdotadosP1.length < 3) {
        animaisAdotadosP1.push(nomeAnimal);
        resultado.push(`${nomeAnimal} - pessoa 1`);
      } else if (p2Satisfaz && animaisAdotadosP2.length < 3) {
        animaisAdotadosP2.push(nomeAnimal);
        resultado.push(`${nomeAnimal} - pessoa 2`);
      } else {
        resultado.push(`${nomeAnimal} - abrigo`);
      }
    }

    resultado.sort();
    return { lista: resultado };
  }
}

export { AbrigoAnimais };
