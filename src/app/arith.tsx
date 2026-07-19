import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, useColorScheme, View } from 'react-native';

export default function ArithScreen() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState<string | number | null>(null);
  const isDark = useColorScheme() === 'dark';

  const calculate = (op: 'ADD' | 'SUB' | 'MUL' | 'DIV') => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    if (isNaN(n1) || isNaN(n2)) { setResult('ERROR'); return; }
    if (op === 'ADD') setResult(n1 + n2);
    if (op === 'SUB') setResult(n1 - n2);
    if (op === 'MUL') setResult(n1 * n2);
    if (op === 'DIV') setResult(n2 === 0 ? 'OUT' : parseFloat((n1 / n2).toFixed(2)));
  };

  const colors = {
    bg: isDark ? '#0F1115' : '#FFFDF9',
    frame: isDark ? '#171B24' : '#1D3557',
    display: isDark ? '#0F1115' : '#F1FAEE',
    displayText: isDark ? '#E63946' : '#1D3557',
    inputBg: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
    inputText: '#FFFDF9',
    shadow: '#0F1115'
  };

  return (
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: colors.bg }]}>
      <View style={[styles.scoreboardFrame, { backgroundColor: colors.frame }]}>
        
        <Text style={styles.scoreTitle}>LEAGUE CALCULATION</Text>
        <View style={styles.thickLine} />

        <View style={[styles.displayArea, { backgroundColor: colors.display }]}>
          <Text style={styles.displayLabel}>TEAM SCORE</Text>
          <Text style={[styles.displayValue, { color: colors.displayText }]}>{result !== null ? result : '00'}</Text>
        </View>

        <TextInput style={[styles.stadiumInput, { backgroundColor: colors.inputBg }]} placeholder="RUNS 1" placeholderTextColor="#A8DADC" keyboardType="numeric" value={num1} onChangeText={setNum1} />
        <TextInput style={[styles.stadiumInput, { backgroundColor: colors.inputBg }]} placeholder="RUNS 2" placeholderTextColor="#A8DADC" keyboardType="numeric" value={num2} onChangeText={setNum2} />

        <View style={styles.actionGrid}>
          {['ADD', 'SUB', 'MUL', 'DIV'].map((op) => (
            <View key={op} style={[styles.buttonShadowWrapper, { flex: 1, minWidth: '45%', backgroundColor: colors.shadow }]}>
              <Pressable style={({ pressed }) => [styles.popArtButton, { backgroundColor: '#E63946' }, pressed && styles.popArtButtonPressed]} onPress={() => calculate(op as any)}>
                <Text style={styles.gridBtnText}>{op}</Text>
              </Pressable>
            </View>
          ))}
        </View>

        <View style={[styles.buttonShadowWrapper, { width: '100%', marginTop: 6, backgroundColor: colors.shadow }]}>
          <Pressable style={({ pressed }) => [styles.popArtButton, { backgroundColor: '#1D3557', borderColor: isDark ? '#E63946' : '#FFFDF9' }, pressed && styles.popArtButtonPressed]} onPress={() => { setNum1(''); setNum2(''); setResult(null); }}>
            <Text style={styles.clearText}>RESET SCOREBOARD</Text>
          </Pressable>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, justifyContent: 'center', alignItems: 'center' },
  scoreboardFrame: { borderWidth: 3, borderColor: '#E63946', padding: 20, width: '100%', maxWidth: 400, borderRadius: 8 },
  scoreTitle: { fontFamily: 'Playwrite New Zealand Guides', fontSize: 13, color: '#FFFDF9', textAlign: 'center' },
  thickLine: { width: '100%', height: 3, backgroundColor: '#E63946', marginVertical: 14 },
  displayArea: { width: '100%', padding: 20, borderRadius: 4, alignItems: 'center', marginBottom: 16, borderWidth: 1.5, borderColor: '#E63946' },
  displayLabel: { fontFamily: 'Saira', fontSize: 10, color: '#E63946', letterSpacing: 1.5, fontWeight: 'bold' },
  displayValue: { fontFamily: 'Saira', fontSize: 32, fontWeight: 'bold' },
  stadiumInput: { fontFamily: 'Saira', width: '100%', borderWidth: 1, borderColor: '#457B9D', borderRadius: 4, padding: 10, marginBottom: 14, color: '#FFFDF9', fontSize: 14 },
  actionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 6 },
  buttonShadowWrapper: { borderRadius: 6 },
  popArtButton: { paddingVertical: 14, borderRadius: 6, borderWidth: 3, borderColor: '#0F1115', alignItems: 'center', transform: [{ translateX: -4 }, { translateY: -4 }] },
  popArtButtonPressed: { transform: [{ translateX: 0 }, { translateY: 0 }] },
  gridBtnText: { fontFamily: 'Saira', fontWeight: 'bold', fontSize: 13, color: '#FFFDF9' },
  clearText: { fontFamily: 'Saira', color: '#FFFDF9', fontWeight: 'bold', fontSize: 11, letterSpacing: 1 }
});