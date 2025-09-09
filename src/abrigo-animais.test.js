// test/abrigo-animais.test.js
import { AbrigoAnimais } from '../src/abrigo-animais.js';

describe('AbrigoAnimais', () => {
  let abrigo;

  beforeEach(() => {
    abrigo = new AbrigoAnimais();
  });

  test('Caso válido - Rex adotado pela pessoa 1', () => {
    const resultado = abrigo.encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo'
    );
    expect(resultado.lista).toEqual(['Fofo - abrigo', 'Rex - pessoa 1']);
  });

  test('Animal inválido', () => {
    const resultado = abrigo.encontraPessoas(
      'CAIXA,RATO', 'RATO,BOLA', 'Lulu'
    );
    expect(resultado.erro).toBe('Animal inválido');
  });

  test('Brinquedo inválido', () => {
    const resultado = abrigo.encontraPessoas(
      'CARRO,BOLA', 'RATO,BOLA', 'Rex'
    );
    expect(resultado.erro).toBe('Brinquedo inválido');
  });
});