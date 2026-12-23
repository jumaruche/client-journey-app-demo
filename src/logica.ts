import type { Certidao, Membro } from './dados'

/** Fatia de progresso de cada etapa: concluídas = cheias, atual = meia, futuras = vazias. */
export function progressoDasEtapas(total: number, atual: number): number[] {
  return Array.from({ length: total }, (_, i) => (i + 1 < atual ? 1 : i + 1 === atual ? 0.5 : 0))
}

export interface Pendencia {
  membro: string
  documento: string
}

export function pendenciasDaPasta(membros: Membro[]): Pendencia[] {
  return membros.flatMap((m) =>
    m.documentos.filter((d) => d.status === 'aguardando').map((d) => ({ membro: m.nome, documento: d.nome })),
  )
}

export function resumoDaPasta(membros: Membro[]): string {
  const faltam = pendenciasDaPasta(membros).length
  const pessoas = `${membros.length} ${membros.length === 1 ? 'membro' : 'membros'}`
  if (faltam === 0) return `${pessoas}, documentação completa`
  return `${pessoas}, falta${faltam === 1 ? '' : 'm'} ${faltam} ${faltam === 1 ? 'documento' : 'documentos'}`
}

export function resumoDasCertidoes(certidoes: Certidao[]): string {
  const prontas = certidoes.filter((c) => c.pronta).length
  return `${prontas} de ${certidoes.length} prontas`
}

export function mensagemValida(texto: string): boolean {
  return texto.trim().length >= 10
}
