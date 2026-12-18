import { View } from 'react-native';
import { router } from 'expo-router';
import { Play, Radio as LiveIcon } from 'lucide-react-native';
import { Avatar, Badge, Button, Card, PushedHeader, SectionTitle, ShellContent, Txt, cn } from '@/components/ui';

const transcript = [
  ['Saar', 'Hi Priya, Arjun is unavailable right now. How can I help?'],
  ['Priya', 'Can you remind him about our review tomorrow at eleven?'],
  ['Saar', 'I’ll pass that along and let him know you need the deck beforehand.'],
  ['Saar', 'Anything else I can help with?'],
];

export default function CallDetails() {
  return (
    <ShellContent>
      <PushedHeader back="Calls" title="Call details" />
      <View className="items-center gap-2">
        <Avatar initials="PS" size={72} />
        <Txt className="mt-2 text-2xl font-semibold tracking-tight">Priya Sharma</Txt>
        <Txt className="text-muted-foreground">+91 98220 11440</Txt>
        <Badge label="AI answered" tone="success" />
      </View>

      <Card className="gap-3">
        <Txt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Call summary</Txt>
        <Txt className="text-base leading-6">Priya asked about tomorrow’s 11:00 AM review and requested the deck before the meeting.</Txt>
        <Txt className="text-xs text-muted-foreground">Today · 10:42 AM · 2m 18s</Txt>
        <Button variant="outline" icon={Play} label="Play recording" className="mt-1 border-primary/40" textClassName="text-primary" />
      </Card>

      <View className="gap-3">
        <SectionTitle>Transcript</SectionTitle>
        <Card className="gap-4">
          {transcript.map(([who, text], i) => (
            <View key={i} className="flex-row gap-3">
              <Txt className={cn('w-12 font-medium', who === 'Saar' ? 'text-primary' : 'text-muted-foreground')}>{who}</Txt>
              <Txt className="flex-1 leading-5 text-foreground/80">{text}</Txt>
            </View>
          ))}
        </Card>
      </View>

      <View className="flex-row gap-3">
        <Button variant="secondary" label="Add note" className="flex-1" />
        <Button variant="secondary" label="Share summary" className="flex-1" />
      </View>
      {/* Demo entry point to the live-call screens, which have no other trigger until telephony is wired up. */}
      <Button variant="ghost" icon={LiveIcon} label="Preview live call" onPress={() => router.push('/live-call')} />
    </ShellContent>
  );
}
