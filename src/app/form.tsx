import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, useColorScheme, View } from 'react-native';

export default function CedFormScreen() {
  const [form, setForm] = useState({ name: '', email: '', studentId: '', major: '' });
  const isDark = useColorScheme() === 'dark';

  const colors = {
    bg: isDark ? '#0F1115' : '#FFFDF9',
    frame: isDark ? '#171B24' : '#1D3557',
    inputLine: isDark ? '#E63946' : '#FFFDF9',
    shadow: '#0F1115'
  };

  return (
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: colors.bg }]}>
      <View style={[styles.ticketFrame, { backgroundColor: colors.frame }]}>
        
        <Text style={styles.ticketHeader}>ADMIT ONE - RETRO CONCERT</Text>
        <View style={styles.dashLine} />

        <View style={styles.ticketBody}>
          <View style={styles.leftFields}>
            {['NAME', 'EMAIL', 'STUDENT ID', 'MAJOR'].map((field) => (
              <View key={field} style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>{field}</Text>
                <TextInput 
                  style={[styles.fieldInput, { borderBottomColor: colors.inputLine }]} 
                  placeholder={`MEMBER ${field}`}
                  placeholderTextColor="#5C6B73"
                  onChangeText={(val) => {
                    if(field==='NAME') setForm({...form, name: val});
                    if(field==='EMAIL') setForm({...form, email: val});
                    if(field==='STUDENT ID') setForm({...form, studentId: val});
                    if(field==='MAJOR') setForm({...form, major: val});
                  }}
                />
              </View>
            ))}
          </View>

          <View style={styles.verticalNotchLine} />

          <View style={styles.rightStub}>
            <View style={styles.stubStars}>
              <Text style={styles.starCharacter}>★</Text>
              <Text style={styles.starCharacter}>★</Text>
              <Text style={styles.starCharacter}>★</Text>
            </View>
            <Text style={styles.stubBrand}>JENNIE{"\n"}BALL</Text>
          </View>
        </View>

        <View style={[styles.buttonShadowWrapper, { width: '100%', marginTop: 20, backgroundColor: colors.shadow }]}>
          <Pressable style={({ pressed }) => [styles.popArtButton, { backgroundColor: '#E63946' }, pressed && styles.popArtButtonPressed]} onPress={() => Alert.alert('TICKET ISSUED', 'Welcome to the Ball Show!')}>
            <Text style={styles.bookText}>BOOK BOX SEAT</Text>
          </Pressable>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 16, justifyContent: 'center', alignItems: 'center' },
  ticketFrame: { borderWidth: 3, borderColor: '#E63946', padding: 20, width: '100%', maxWidth: 540, borderRadius: 8 },
  ticketHeader: { fontFamily: 'Playwrite New Zealand Guides', fontSize: 13, color: '#FFFDF9', textAlign: 'center' },
  dashLine: { width: '100%', height: 2, backgroundColor: '#E63946', marginVertical: 14, borderStyle: 'dashed' },
  ticketBody: { flexDirection: 'row' },
  leftFields: { flex: 1.5, paddingRight: 14 },
  verticalNotchLine: { width: 2, backgroundColor: '#E63946', borderStyle: 'dotted', marginHorizontal: 4 },
  rightStub: { flex: 0.5, paddingLeft: 14, alignItems: 'center', justifyContent: 'space-between' },
  fieldGroup: { marginBottom: 12 },
  fieldLabel: { fontFamily: 'Saira', fontSize: 9, fontWeight: 'bold', color: '#E63946', letterSpacing: 1 },
  fieldInput: { fontFamily: 'Saira', borderBottomWidth: 1.5, paddingVertical: 4, fontSize: 13, color: '#FFFDF9' },
  stubStars: { gap: 4, marginTop: 6 },
  starCharacter: { color: '#E63946', fontSize: 16 },
  stubBrand: { fontFamily: 'Saira', fontSize: 11, fontWeight: 'bold', color: '#FFFDF9', textAlign: 'center', letterSpacing: 1, marginBottom: 10 },
  buttonShadowWrapper: { borderRadius: 6 },
  popArtButton: { paddingVertical: 14, borderRadius: 6, borderWidth: 3, borderColor: '#0F1115', alignItems: 'center', transform: [{ translateX: -4 }, { translateY: -4 }] },
  popArtButtonPressed: { transform: [{ translateX: 0 }, { translateY: 0 }] },
  bookText: { fontFamily: 'Saira', color: '#FFFDF9', fontWeight: 'bold', fontSize: 12, letterSpacing: 1.5 }
});