import { View, Text, StyleSheet, Button } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [agua, setAgua] = useState<number>(0);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [metaDiaria, setMetaDiaria] = useState<number>(2000);

  function adicionarAgua(): void {
    setAgua(agua + 250);
  }

  function removerAgua(): void {
    if (agua >= 250) {
      setAgua(agua - 250);
    }
  }

  function alterarBotao(): string {
    return darkMode ? '#c300ff' : '#0371f7';
  }

  function resetarContador(): void {
    setAgua(0);
  }

  const progresso = (agua / metaDiaria) * 100;

  return (
    <View style={[
      styles.container,
      metaDiaria <= agua ? styles.corFundo : (darkMode ? styles.darkContainer : styles.lightContainer),
    ]}
    >
      <Text style={[styles.titulo,
      darkMode ? styles.darkText : styles.lightText
      ]}
      >
        Controle de Água
      </Text>

      <View style={styles.garrafa}>
        <View
          style={[
            styles.aguaGarrafa,
            { height: `${Math.min(progresso, 100)}%` }
          ]}
        />
      </View>

      <Text style={[
        styles.valor,
        darkMode ? styles.darkText : styles.lightText
      ]}
      > {agua} ml</Text>

      <Text style={[
        styles.metaDiaria, ,
        darkMode ? styles.darkText : styles.lightText
      ]}
      >
        Meta Diária: {metaDiaria} ml
      </Text>

      <Text style={[
        styles.porcentagem,
        darkMode ? styles.darkText : styles.lightText
      ]}>
        {Math.floor(progresso)}%
      </Text>

      {progresso >= 100 && (
        <Text style={[
          styles.metaAtingida,
        ]}>
          Parabéns! Você atingiu sua meta diária!
        </Text>
      )}

      <View style={styles.botoesContainer}>
        <View style={styles.botao}>
          <Button
            title='Beber Água'
            onPress={adicionarAgua}
            color={alterarBotao()}
          />
        </View>

        <View style={styles.botao}>
          <Button
            title='Remover Água'
            onPress={removerAgua}
            color={alterarBotao()}
          />
        </View>

        <View style={styles.botao}>
          <Button
            title='Alterar Tema'
            onPress={() => setDarkMode(!darkMode)}
            color={alterarBotao()}
          />
        </View>

        <View style={styles.botao}>
          <Button
            title='Resetar Contador'
            onPress={resetarContador}
            color={alterarBotao()}
          />
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 18,
    padding: 25,
  },

  titulo: {
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  valor: {
    fontSize: 42,
    fontWeight: 'bold',
  },

  metaDiaria: {
    fontSize: 22,
    fontWeight: '600',
  },

  darkContainer: {
    backgroundColor: '#121212',
  },

  lightContainer: {
    backgroundColor: '#f2f2f2',
  },

  darkText: {
    color: '#FFFFFF',
  },

  lightText: {
    color: '#000000',
  },

  corFundo: {
    backgroundColor: '#6ee7ff',
  },

  garrafa: {
    width: 100,
    height: 220,
    borderWidth: 4,
    borderColor: '#0371f7',
    borderRadius: 20,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    backgroundColor: '#dbeafe',
  },

  aguaGarrafa: {
    width: '100%',
    backgroundColor: '#38bdf8',
  },

  progresso: {
    height: '100%',
    backgroundColor: '#0ea5e9',
    borderRadius: 20,
  },

  porcentagem: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  botoesContainer: {
    width: '80%',
    gap: 12,
  },

  botao: {
    width: '100%',
    borderRadius: 10,
    overflow: 'hidden',
  },

  metaAtingida: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#16a34a',
  },
});