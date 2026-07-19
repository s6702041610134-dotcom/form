import { Tabs } from 'expo-router';
import { StyleSheet, useColorScheme } from 'react-native';

export default function Layout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // USA Jennie Ball Show Theme Palette
  const theme = {
    background: isDark ? '#0F1115' : '#FFFDF9', // ครีมงาช้าง / ดำกรมท่าลึก
    tabBarBg: isDark ? '#171B24' : '#E63946', // แดงสดโชว์ไทม์ / กรมท่าเข้ม
    activeText: isDark ? '#E63946' : '#FFFDF9', 
    inactiveText: isDark ? '#5C6B73' : '#F1FAEE',
    border: '#E63946',
    headerBg: isDark ? '#171B24' : '#1D3557' // กรมท่า Varsity
  };

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.headerBg,
          borderBottomWidth: 3,
          borderBottomColor: theme.border,
          shadowOpacity: 0,
          elevation: 0,
        },
        headerTintColor: '#FFFDF9',
        headerTitleStyle: styles.headerTitle,
        tabBarStyle: {
          backgroundColor: theme.tabBarBg,
          borderTopWidth: 3,
          borderTopColor: theme.border,
          height: 65,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarActiveTintColor: theme.activeText,
        tabBarInactiveTintColor: theme.inactiveText,
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'JENNIE BALL SHOW', tabBarLabel: 'BALLS' }} />
      <Tabs.Screen name="arith" options={{ title: 'VARSITY SCOREBOARD', tabBarLabel: 'CALC' }} />
      <Tabs.Screen name="form" options={{ title: 'SHOWTIME REGISTRATION', tabBarLabel: 'FORM' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  headerTitle: {
    fontFamily: 'Playwrite New Zealand Guides',
    fontSize: 14,
    letterSpacing: 1,
  },
  tabLabel: {
    fontFamily: 'Saira',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});