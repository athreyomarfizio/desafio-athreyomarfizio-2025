export class AbrigoAnimais {
  constructor() {
    this.animais = {
      'Rex': { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      'Mimi': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      'Fofo': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      'Zero': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      'Bola': { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      'Bebe': { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      'Loco': { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };
    
    this.brinquedosValidos = new Set(['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE']);
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      const validacao = this.validarEntradas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais);
      if (validacao.erro) return validacao;

      const pessoa1 = brinquedosPessoa1.split(',');
      const pessoa2 = brinquedosPessoa2.split(',');
      const animaisLista = ordemAnimais.split(',');
      
      const resultado = {};
      const animaisAdotadosPessoa1 = new Set();
      const animaisAdotadosPessoa2 = new Set();

      for (const animalNome of animaisLista) {
        const animal = this.animais[animalNome];
        
        const podePessoa1 = this.podeAdotar(animal, pessoa1, animaisAdotadosPessoa1.size);
        const podePessoa2 = this.podeAdotar(animal, pessoa2, animaisAdotadosPessoa2.size);
        
        if (podePessoa1 && podePessoa2) {
          resultado[animalNome] = 'abrigo';
        } else if (podePessoa1) {
          resultado[animalNome] = 'pessoa 1';
          animaisAdotadosPessoa1.add(animalNome);
        } else if (podePessoa2) {
          resultado[animalNome] = 'pessoa 2';
          animaisAdotadosPessoa2.add(animalNome);
        } else {
          resultado[animalNome] = 'abrigo';
        }
      }

      const lista = Object.keys(resultado)
        .sort()
        .map(animal => `${animal} - ${resultado[animal]}`);

      return { lista };

    } catch (error) {
      return { erro: error.message };
    }
  }

  validarEntradas(brinquedosP1, brinquedosP2, ordemAnimais) {
    const animaisInput = ordemAnimais.split(',');
    const animaisVistos = new Set();
    
    for (const animal of animaisInput) {
      if (!this.animais[animal] || animaisVistos.has(animal)) {
        return { erro: 'Animal inválido' };
      }
      animaisVistos.add(animal);
    }

    const validarBrinquedos = (brinquedos) => {
      const brinquedosVistos = new Set();
      for (const brinquedo of brinquedos.split(',')) {
        if (!this.brinquedosValidos.has(brinquedo) || brinquedosVistos.has(brinquedo)) {
          return false;
        }
        brinquedosVistos.add(brinquedo);
      }
      return true;
    };

    if (!validarBrinquedos(brinquedosP1) || !validarBrinquedos(brinquedosP2)) {
      return { erro: 'Brinquedo inválido' };
    }

    return { sucesso: true };
  }

  podeAdotar(animal, brinquedosPessoa, animaisAdotadosCount) {
    if (animaisAdotadosCount >= 3) return false;

    if (animal.nome === 'Loco') {
      return animal.brinquedos.some(brinquedo => brinquedosPessoa.includes(brinquedo));
    }

    if (animal.tipo === 'gato') {
      return this.verificarOrdemExata(animal.brinquedos, brinquedosPessoa);
    }

    return this.verificarOrdemComIntercalacao(animal.brinquedos, brinquedosPessoa);
  }

  verificarOrdemExata(brinquedosAnimal, brinquedosPessoa) {
    let indexAnimal = 0;
    for (const brinquedo of brinquedosPessoa) {
      if (brinquedo === brinquedosAnimal[indexAnimal]) {
        indexAnimal++;
        if (indexAnimal === brinquedosAnimal.length) return true;
      }
    }
    return false;
  }

  verificarOrdemComIntercalacao(brinquedosAnimal, brinquedosPessoa) {
    let indexAnimal = 0;
    for (const brinquedo of brinquedosPessoa) {
      if (indexAnimal < brinquedosAnimal.length && brinquedo === brinquedosAnimal[indexAnimal]) {
        indexAnimal++;
      }
    }
    return indexAnimal === brinquedosAnimal.length;
  }
}

export { AbrigoAnimais as AbrigoAnimais };