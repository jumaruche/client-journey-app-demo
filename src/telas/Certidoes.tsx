import { StyleSheet, Text, View } from 'react-native'
import { CERTIDOES } from '../dados'
import { resumoDasCertidoes } from '../logica'
import { cor, espaco } from '../tema'

export function Certidoes() {
  return (
    <View style={{ gap: espaco.m }}>
      <Text accessibilityRole="header" aria-level={1} style={s.titulo}>Certidões</Text>
      <Text style={s.resumo}>{resumoDasCertidoes(CERTIDOES)}</Text>
      {CERTIDOES.map((c) => (
        <View key={c.id} style={s.item}>
          <Text style={s.nome}>{c.titulo}</Text>
          <Text style={[s.estado, { color: c.pronta ? cor.verdeEscuro : cor.ambar }]}>
            {c.pronta ? 'PDF pronto para baixar' : 'Em preparo'}
          </Text>
        </View>
      ))}
      <Text style={s.nota}>Demonstração: o download não está ligado a nenhum arquivo.</Text>
    </View>
  )
}

const s = StyleSheet.create({
  titulo: { color: cor.tinta, fontSize: 24, fontWeight: '800' },
  resumo: { color: cor.texto, fontSize: 15 },
  item: { backgroundColor: cor.suave, borderRadius: 16, padding: espaco.m, gap: 2 },
  nome: { color: cor.tinta, fontSize: 15, fontWeight: '800' },
  estado: { fontSize: 13, fontWeight: '600' },
  nota: { color: cor.texto, fontSize: 12, fontStyle: 'italic' },
})
