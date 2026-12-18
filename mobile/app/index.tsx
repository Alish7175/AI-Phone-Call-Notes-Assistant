import { View } from 'react-native';
import { router } from 'expo-router';
import { AudioLines, FileText, ShieldCheck, Sparkles } from 'lucide-react-native';
import { Button, Page, Txt } from '@/components/ui';
import { C } from '@/lib/theme';

const benefits = [
  { icon: AudioLines, label: 'Answers naturally' },
  { icon: FileText, label: 'Transcribes every detail' },
  { icon: ShieldCheck, label: 'You stay in control' },
];

export default function Welcome() {
  return (
    <Page>
      <View className="items-end">
        <Button variant="ghost" label="Sign in" onPress={() => router.push('/sign-in')} />
      </View>
      <View className="flex-1 items-center justify-center gap-8 py-8">
        <View className="h-20 w-20 items-center justify-center rounded-xl border border-primary/30 bg-primary/20">
          <Sparkles size={32} color={C.primary} />
        </View>
        <View className="items-center gap-4">
          <Txt className="text-center text-4xl font-semibold tracking-tight">Your calls, handled.</Txt>
          <Txt className="text-center text-base leading-7 text-foreground/70">
            Saar answers when you can’t, keeps every detail private, and gives you the choice to step in.
          </Txt>
        </View>
        <View className="w-full gap-4 rounded-xl border border-primary/20 bg-primary/15 p-5">
          {benefits.map(({ icon: Icon, label }) => (
            <View key={label} className="flex-row items-center gap-4">
              <Icon size={20} color={C.primary} />
              <Txt>{label}</Txt>
            </View>
          ))}
        </View>
      </View>
      <View className="gap-3 pb-2">
        <Button size="lg" label="Get started" onPress={() => router.push('/sign-in')} />
        <Button variant="ghost" label="See how it works" onPress={() => router.push('/settings/help')} />
      </View>
    </Page>
  );
}
