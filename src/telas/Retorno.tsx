import { useState } from 'react'
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { mensagemValida } from '../logica'
import { cor, espaco } from '../tema'

export function Retorno() {
  const [texto, setTexto] = useState('')
  const [enviada, setEnviada] = useState(false)
  const valida = mensagemValida(texto)

  if (enviada) {
    return (
      <View style={{ gap: espaco.m }}>
        <Text accessibilityRole="header" aria-level={1} style={s.titulo}>Recebemos!</Text>
        <Text accessibilityLiveRegion="polite" style={s.texto}>
          A equipe vai responder pelo aplicativo. (Demonstração: a mensagem não foi enviada a lugar nenhum.)
        </Text>
        <Pressable accessibilityRole="button" onPress={() => { setEnviada(false); setTexto('') }} style={s.botaoClaro}>
          <Text style={s.botaoClaroTexto}>Escrever outra</Text>
        </Pressable>
      </View>
    )
  }

  return (
    <View style={{ gap: espaco.m }}>
      <Text accessibilityRole="header" aria-level={1} style={s.titulo}>Vamos te dar retorno</Text>
      <Text style={s.texto}>Ficou sem resposta ou tem uma dúvida? Escreva aqui. Quanto mais detalhe, mais rápido ajudamos.</Text>
      <TextInput
        accessibilityLabel="Sua mensagem"
        multiline
        value={texto}
        onChangeText={setTexto}
        placeholder="Escreva sua mensagem…"
        style={s.campo}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !valida }}
        disabled={!valida}
        onPress={() => setEnviada(true)}
        style={[s.botao, !valida && { opacity: 0.4 }]}
      >
        <Text style={s.botaoTexto}>Enviar</Text>
      </Pressable>
      {!valida && texto.length > 0 && <Text style={s.nota}>Escreva pelo menos 10 caracteres.</Text>}
    </View>
  )
}

const s = StyleSheet.create({
  titulo: { color: cor.tinta, fontSize: 24, fontWeight: '800' },
  texto: { color: cor.texto, fontSize: 15 },
  campo: { minHeight: 120, borderWidth: 1, borderColor: cor.linha, borderRadius: 12, padding: 12, textAlignVertical: 'top', fontSize: 15, color: cor.tinta },
  botao: { backgroundColor: cor.tinta, borderRadius: 24, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  botaoTexto: { color: '#fff', fontWeight: '800', fontSize: 16 },
  botaoClaro: { borderWidth: 1, borderColor: cor.tinta, borderRadius: 24, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  botaoClaroTexto: { color: cor.tinta, fontWeight: '800', fontSize: 16 },
  nota: { color: cor.texto, fontSize: 12 },
})
