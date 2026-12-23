// Dados 100% fictícios. A marca "Jabuti" e os nomes são inventados para a demonstração.
export type StatusDocumento = 'anexado' | 'aguardando'

export interface Membro {
  id: string
  nome: string
  parentesco: string
  documentos: { nome: string; status: StatusDocumento }[]
}

export interface Certidao {
  id: string
  titulo: string
  pronta: boolean
}

export const ETAPAS = ['Documentação', 'Análise', 'Contrato', 'Processo', 'Audiência', 'Conclusão'] as const

export const ETAPA_ATUAL = 4 // posição (1 a 6) da etapa em que a Família Exemplo está

export const FAMILIA = 'Família Exemplo'

export const MEMBROS_INICIAIS: Membro[] = [
  { id: 'm1', nome: 'Fulano Exemplo', parentesco: 'Requerente', documentos: [
    { nome: 'Certidão de nascimento', status: 'anexado' },
    { nome: 'Certidão de casamento', status: 'anexado' },
  ] },
  { id: 'm2', nome: 'Beltrano Exemplo', parentesco: 'Requerente', documentos: [
    { nome: 'Certidão de nascimento', status: 'anexado' },
    { nome: 'Certidão de casamento', status: 'aguardando' },
  ] },
  { id: 'm3', nome: 'Nonno Exemplo', parentesco: 'Ascendente', documentos: [
    { nome: 'Certidão de nascimento', status: 'anexado' },
  ] },
]

export const CERTIDOES: Certidao[] = [
  { id: 'c1', titulo: 'Nascimento · Fulano Exemplo', pronta: true },
  { id: 'c2', titulo: 'Nascimento · Beltrano Exemplo', pronta: true },
  { id: 'c3', titulo: 'Casamento · Beltrano Exemplo', pronta: false },
]
