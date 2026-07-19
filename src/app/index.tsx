import { useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';

export default function CounterScreen() {
  const [count, setCount] = useState(0);
  const isDark = useColorScheme() === 'dark';
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const triggerPopAnimation = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 1.3, duration: 60, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, friction: 4, tension: 40, useNativeDriver: true })
    ]).start();
  };

  const handleIncrement = () => {
    setCount(count + 1);
    triggerPopAnimation();
  };

  const handleDecrement = () => {
    setCount(Math.max(0, count - 1));
    triggerPopAnimation();
  };

  // Dynamic Theme Mapping
  const colors = {
    bg: isDark ? '#0F1115' : '#FFFDF9',
    frame: isDark ? '#171B24' : '#1D3557',
    innerBall: isDark ? '#0F1115' : '#FFFDF9',
    text: isDark ? '#FFFDF9' : '#1D3557',
    shadow: '#0F1115'
  };

  return (
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: colors.bg }]}>
      <View style={[styles.showFrame, { backgroundColor: colors.frame }]}>
        
        <Text style={styles.starsDecoration}>★ ★ ★ JENNIE SHOW ★ ★ ★</Text>
        <Text style={styles.mainHeadline}>RETRO BALL ENGINE</Text>
        <View style={styles.stripedLine} />

        <View style={styles.ballOuter}>
          <View style={[styles.ballInner, { backgroundColor: colors.innerBall }]}>
            <Animated.Text style={[styles.ballNumber, { color: colors.text, transform: [{ scale: scaleAnim }] }]}>
              {count}
            </Animated.Text>
            <Text style={styles.ballLabel}>BALLS PITCHED</Text>
          </View>
        </View>

        {/* 3D Pop-Art Interactive Buttons */}
        <View style={styles.row}>
          <View style={[styles.buttonShadowWrapper, { flex: 1, backgroundColor: colors.shadow }]}>
            <Pressable 
              style={({ pressed }) => [styles.popArtButton, { backgroundColor: '#E63946' }, pressed && styles.popArtButtonPressed]} 
              onPress={handleDecrement}
            >
              <Text style={styles.btnText}>STRIKE (-)</Text>
            </Pressable>
          </View>

          <View style={[styles.buttonShadowWrapper, { flex: 1, backgroundColor: colors.shadow }]}>
            <Pressable 
              style={({ pressed }) => [styles.popArtButton, { backgroundColor: '#457B9D' }, pressed && styles.popArtButtonPressed]} 
              onPress={handleIncrement}
            >
              <Text style={styles.btnText}>HOMERUN (+)</Text>
            </Pressable>
          </View>
        </View>

        <View style={[styles.buttonShadowWrapper, { width: '100%', marginTop: 6, backgroundColor: colors.shadow }]}>
          <Pressable 
            style={({ pressed }) => [styles.popArtButton, { backgroundColor: isDark ? '#0F1115' : '#171B24' }, pressed && styles.popArtButtonPressed]} 
            onPress={() => { setCount(0); triggerPopAnimation(); }}
          >
            <Text style={styles.resetText}>RESET ALL INNINGS</Text>
          </Pressable>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, justifyContent: 'center', alignItems: 'center' },
  showFrame: { borderWidth: 3, borderColor: '#E63946', borderRadius: 8, padding: 24, width: '100%', maxWidth: 400, alignItems: 'center' },
  starsDecoration: { fontFamily: 'Saira', fontSize: 11, color: '#E63946', letterSpacing: 2, fontWeight: 'bold' },
  mainHeadline: { fontFamily: 'Playwrite New Zealand Guides', fontSize: 18, color: '#FFFDF9', textAlign: 'center', marginTop: 6 },
  stripedLine: { width: '100%', height: 4, backgroundColor: '#E63946', marginVertical: 20 },
  ballOuter: { width: 170, height: 170, borderRadius: 85, borderWidth: 4, borderColor: '#E63946', padding: 4, marginBottom: 25 },
  ballInner: { flex: 1, borderRadius: 80, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderStyle: 'dashed', borderColor: '#E63946' },
  ballNumber: { fontFamily: 'Saira', fontSize: 56, fontWeight: 'bold' },
  ballLabel: { fontFamily: 'Saira', fontSize: 9, color: '#E63946', letterSpacing: 1, fontWeight: '700' },
  row: { flexDirection: 'row', gap: 14, width: '100%', marginBottom: 8 },
  buttonShadowWrapper: { borderRadius: 6 },
  popArtButton: { paddingVertical: 14, borderRadius: 6, borderWidth: 3, borderColor: '#0F1115', alignItems: 'center', transform: [{ translateX: -4 }, { translateY: -4 }] },
  popArtButtonPressed: { transform: [{ translateX: 0 }, { translateY: 0 }] },
  btnText: { fontFamily: 'Saira', color: '#FFFDF9', fontWeight: 'bold', fontSize: 13, letterSpacing: 0.5 },
  resetText: { fontFamily: 'Saira', color: '#FFFDF9', fontWeight: 'bold', fontSize: 12, letterSpacing: 1.5 }
});