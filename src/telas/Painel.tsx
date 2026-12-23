import { StyleSheet, Text, View } from 'react-native'
import { ETAPAS, ETAPA_ATUAL, FAMILIA } from '../dados'
import { progressoDasEtapas } from '../logica'
import { cor, espaco } from '../tema'

export function Painel() {
  const fatias = progressoDasEtapas(ETAPAS.length, ETAPA_ATUAL)
  return (
    <View style={{ gap: espaco.m }}>
      <View>
        <Text style={s.saudacao}>Bem-vinda,</Text>
        <Text accessibilityRole="header" aria-level={1} style={s.nome}>{FAMILIA}</Text>
      </View>
      <View
        accessibilityRole="image"
        accessibilityLabel={`Etapa ${ETAPA_ATUAL} de ${ETAPAS.length}: ${ETAPAS[ETAPA_ATUAL - 1]}`}
        style={s.barras}
      >
        {fatias.map((f, i) => (
          <View key={ETAPAS[i]} style={s.trilha}>
            <View style={[s.preenchido, { width: `${f * 100}%` }]} />
          </View>
        ))}
      </View>
      <View style={s.cartaoSuave}>
        <Text style={s.titulo}>Etapa {ETAPA_ATUAL}: {ETAPAS[ETAPA_ATUAL - 1]}</Text>
        <Text style={s.item}>✓ Dados confirmados para o processo.</Text>
        <Text style={[s.item, { color: cor.texto }]}>○ Acompanhamento do andamento.</Text>
      </View>
      <View style={s.cartao}>
        <Text style={s.rotulo}>Status do processo</Text>
        <Text style={s.destaque}>Processo protocolado</Text>
        <Text style={s.item}>A equipe acompanha o andamento por você.</Text>
      </View>
    </View>
  )
}

const s = StyleSheet.create({
  saudacao: { color: cor.texto, fontSize: 15 },
  nome: { color: cor.tinta, fontSize: 26, fontWeight: '800' },
  barras: { flexDirection: 'row', gap: 4 },
  trilha: { flex: 1, height: 6, borderRadius: 3, backgroundColor: cor.linha, overflow: 'hidden' },
  preenchido: { height: 6, backgroundColor: cor.verde },
  cartaoSuave: { backgroundColor: cor.suave, borderRadius: 16, padding: espaco.m, gap: espaco.p },
  cartao: { borderWidth: 1, borderColor: cor.linha, borderRadius: 16, padding: espaco.m, gap: 6 },
  titulo: { color: cor.tinta, fontSize: 16, fontWeight: '800' },
  rotulo: { color: cor.texto, fontSize: 12, fontWeight: '600' },
  destaque: { color: cor.tinta, fontSize: 17, fontWeight: '800' },
  item: { color: cor.tinta, fontSize: 14 },
})
