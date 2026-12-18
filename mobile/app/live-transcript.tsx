import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ellipsis } from 'lucide-react-native';
import { Avatar, Button, PushedHeader, Txt, cn } from '@/components/ui';

const lines = [
  ['10:42:12', 'Saar', 'Hi Priya, Arjun is unavailable right now. How can I help?'],
  ['10:42:24', 'Priya', 'Can you remind him about tomorrow’s review?'],
  ['10:42:39', 'Saar', 'Of course. I’ll pass that along.'],
  ['10:42:51', 'Priya', 'Please send him the deck before 11.'],
];

export default function LiveTranscript() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="px-5 pt-2">
        <PushedHeader back="Back to call" title="Live transcript" right={<Button variant="ghost" size="icon" icon={Ellipsis} accessibilityLabel="More options" />} />
      </View>
      <View className="mx-5 mt-3 flex-row items-center gap-3 rounded-xl border border-border bg-card p-3">
        <Avatar initials="PS" size={36} />
        <Txt className="flex-1 font-medium">Priya Sharma</Txt>
        <View className="h-2 w-2 rounded-full bg-success" />
        <Txt className="text-xs text-muted-foreground">02:18 live</Txt>
      </View>

      <ScrollView className="flex-1" contentContainerClassName="gap-4 px-5 py-6">
        {lines.map(([time, who, text]) => {
          const ai = who === 'Saar';
          return (
            <View key={time} className={cn('max-w-[85%] gap-1', ai ? 'self-start' : 'self-end')}>
              <Txt className={cn('text-[11px] text-muted-foreground', !ai && 'text-right')}>
                {who} · {time}
              </Txt>
              <View className={cn('rounded-2xl border p-3', ai ? 'border-primary/20 bg-primary/10' : 'border-border bg-muted')}>
                <Txt className="text-base leading-6">{text}</Txt>
              </View>
            </View>
          );
        })}
      </ScrollView>

      <View className="gap-4 border-t border-border px-5 pb-4 pt-4">
        <View accessibilityLabel="Saar is listening" className="flex-row items-center justify-center gap-2">
          {[1, 0.6, 0.3].map((o) => (
            <View key={o} style={{ opacity: o }} className="h-1.5 w-1.5 rounded-full bg-primary" />
          ))}
          <Txt className="text-muted-foreground">Saar is listening</Txt>
        </View>
        <View className="flex-row gap-3">
          <Button variant="outline" size="lg" label="Take over" className="flex-1" />
          <Button variant="destructive" size="lg" label="End call" className="flex-1" onPress={() => router.dismiss(2)} />
        </View>
      </View>
    </SafeAreaView>
  );
}
