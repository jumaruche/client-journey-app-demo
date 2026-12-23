import { StatusBar } from 'expo-status-bar'
import { useState } from 'react'
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Certidoes } from './src/telas/Certidoes'
import { Painel } from './src/telas/Painel'
import { Pasta } from './src/telas/Pasta'
import { Retorno } from './src/telas/Retorno'
import { cor, espaco } from './src/tema'

const ABAS = [
  { id: 'painel', nome: 'Painel', tela: Painel },
  { id: 'pasta', nome: 'Pasta', tela: Pasta },
  { id: 'certidoes', nome: 'Certidões', tela: Certidoes },
  { id: 'retorno', nome: 'Retorno', tela: Retorno },
] as const

export default function App() {
  const [aba, setAba] = useState<(typeof ABAS)[number]['id']>('painel')
  const Tela = ABAS.find((a) => a.id === aba)!.tela

  return (
    <View role="main" style={s.raiz}>
      <StatusBar style="dark" />
      <Text style={s.aviso}>Demonstração · marca, nomes e dados fictícios</Text>
      <ScrollView contentContainerStyle={s.conteudo}>
        <Tela />
      </ScrollView>
      <View accessibilityRole="tablist" style={s.abas}>
        {ABAS.map((a) => (
          <Pressable
            key={a.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: a.id === aba }}
            onPress={() => setAba(a.id)}
            style={s.aba}
          >
            <Text style={[s.abaTexto, a.id === aba && s.abaAtiva]}>{a.nome}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  )
}

const s = StyleSheet.create({
  raiz: { flex: 1, ...(Platform.OS === 'web' ? ({ height: '100vh' } as object) : {}), backgroundColor: cor.fundo, paddingTop: Platform.OS === 'web' ? 0 : 40, maxWidth: 480, width: '100%', alignSelf: 'center' },
  aviso: { textAlign: 'center', fontSize: 12, color: cor.texto, paddingVertical: 6, backgroundColor: cor.suave },
  conteudo: { padding: espaco.g, paddingBottom: 48 },
  abas: { flexDirection: 'row', borderTopWidth: 1, borderColor: cor.linha },
  aba: { flex: 1, minHeight: 52, alignItems: 'center', justifyContent: 'center' },
  abaTexto: { color: cor.texto, fontSize: 14 },
  abaAtiva: { color: cor.tinta, fontWeight: '800', textDecorationLine: 'underline' },
})
