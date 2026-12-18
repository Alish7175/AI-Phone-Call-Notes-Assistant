import { Pressable, View } from 'react-native';
import { router, Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { House, Phone, Settings, Users, type LucideIcon } from 'lucide-react-native';
import { Txt } from '@/components/ui';
import { C } from '@/lib/theme';

/** The shared "mira-app-shell" fragment from Flowstep: brand header + 4-tab bottom nav. */
function ShellHeader() {
  const { top } = useSafeAreaInsets();
  return (
    <View style={{ paddingTop: top }} className="bg-sidebar">
      <View className="h-14 flex-row items-center justify-between px-5">
        <Txt className="text-lg font-semibold tracking-tight text-primary">saar</Txt>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open profile"
          onPress={() => router.navigate('/settings')}
          className="h-8 w-8 items-center justify-center rounded-full bg-muted"
        >
          <Txt className="text-xs font-medium">AK</Txt>
        </Pressable>
      </View>
    </View>
  );
}

const icon = (Icon: LucideIcon) => ({ color }: { color: unknown }) => <Icon size={20} color={color as string} />;

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        header: () => <ShellHeader />,
        tabBarActiveTintColor: C.primary,
        tabBarInactiveTintColor: C.mutedFg,
        tabBarStyle: { backgroundColor: 'rgba(4,5,15,0.92)', borderTopColor: C.border },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '500' },
        sceneStyle: { backgroundColor: C.bg },
      }}
    >
      <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: icon(House) }} />
      <Tabs.Screen name="calls" options={{ title: 'Calls', tabBarIcon: icon(Phone) }} />
      <Tabs.Screen name="contacts" options={{ title: 'Contacts', tabBarIcon: icon(Users) }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarIcon: icon(Settings) }} />
    </Tabs>
  );
}
