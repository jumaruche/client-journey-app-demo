import { describe, expect, it } from 'vitest'
import { CERTIDOES, MEMBROS_INICIAIS } from '../src/dados'
import { mensagemValida, pendenciasDaPasta, progressoDasEtapas, resumoDaPasta, resumoDasCertidoes } from '../src/logica'

describe('progressoDasEtapas', () => {
  it('conclui as anteriores, meia na atual, vazio nas próximas', () => {
    expect(progressoDasEtapas(6, 4)).toEqual([1, 1, 1, 0.5, 0, 0])
  })
  it('na primeira etapa só ela está em andamento', () => {
    expect(progressoDasEtapas(3, 1)).toEqual([0.5, 0, 0])
  })
})

describe('pasta da família', () => {
  it('lista o que falta, por membro', () => {
    expect(pendenciasDaPasta(MEMBROS_INICIAIS)).toEqual([{ membro: 'Beltrano Exemplo', documento: 'Certidão de casamento' }])
  })
  it('resume no singular e no plural', () => {
    expect(resumoDaPasta(MEMBROS_INICIAIS)).toBe('3 membros, falta 1 documento')
    expect(resumoDaPasta(MEMBROS_INICIAIS.slice(0, 1))).toBe('1 membro, documentação completa')
  })
})

it('resume as certidões', () => {
  expect(resumoDasCertidoes(CERTIDOES)).toBe('2 de 3 prontas')
})

it('a mensagem precisa de pelo menos 10 caracteres úteis', () => {
  expect(mensagemValida('   oi   ')).toBe(false)
  expect(mensagemValida('Preciso de ajuda com a pasta')).toBe(true)
})
