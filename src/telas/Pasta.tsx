import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { MEMBROS_INICIAIS, type Membro } from '../dados'
import { pendenciasDaPasta, resumoDaPasta } from '../logica'
import { cor, espaco } from '../tema'

export function Pasta() {
  const [membros, setMembros] = useState<Membro[]>(MEMBROS_INICIAIS)
  const faltas = pendenciasDaPasta(membros)

  const anexar = (idMembro: string, documento: string) =>
    setMembros((atual) =>
      atual.map((m) =>
        m.id === idMembro
          ? { ...m, documentos: m.documentos.map((d) => (d.nome === documento ? { ...d, status: 'anexado' } : d)) }
          : m,
      ),
    )

  return (
    <View style={{ gap: espaco.m }}>
      <Text accessibilityRole="header" aria-level={1} style={s.titulo}>Pasta da família</Text>
      <Text accessibilityLiveRegion="polite" style={s.resumo}>{resumoDaPasta(membros)}</Text>
      {faltas.length > 0 && (
        <View style={s.alerta}>
          <Text style={s.alertaTitulo}>Falta anexar</Text>
          {faltas.map((f) => (
            <Text key={f.membro + f.documento} style={s.alertaTexto}>{f.documento} · {f.membro}</Text>
          ))}
        </View>
      )}
      {membros.map((m) => (
        <View key={m.id} style={s.membro}>
          <Text style={s.nome}>{m.nome}</Text>
          <Text style={s.parentesco}>{m.parentesco}</Text>
          {m.documentos.map((d) => (
            <View key={d.nome} style={s.linha}>
              <Text style={s.documento}>{d.status === 'anexado' ? '✓' : '○'} {d.nome}</Text>
              {d.status === 'aguardando' && (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Anexar ${d.nome} de ${m.nome}`}
                  onPress={() => anexar(m.id, d.nome)}
                  style={s.botao}
                >
                  <Text style={s.botaoTexto}>Anexar</Text>
                </Pressable>
              )}
            </View>
          ))}
        </View>
      ))}
    </View>
  )
}

const s = StyleSheet.create({
  titulo: { color: cor.tinta, fontSize: 24, fontWeight: '800' },
  resumo: { color: cor.texto, fontSize: 15 },
  alerta: { borderWidth: 1, borderColor: cor.alerta, borderRadius: 12, padding: espaco.m, gap: 4 },
  alertaTitulo: { color: cor.alerta, fontWeight: '800' },
  alertaTexto: { color: cor.alerta, fontSize: 14 },
  membro: { backgroundColor: cor.suave, borderRadius: 16, padding: espaco.m, gap: 6 },
  nome: { color: cor.tinta, fontSize: 16, fontWeight: '800' },
  parentesco: { color: cor.texto, fontSize: 13 },
  linha: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 44 },
  documento: { color: cor.tinta, fontSize: 14, flexShrink: 1 },
  botao: { backgroundColor: cor.tinta, borderRadius: 18, paddingHorizontal: 16, paddingVertical: 10, minHeight: 44, justifyContent: 'center' },
  botaoTexto: { color: '#fff', fontWeight: '700' },
})
