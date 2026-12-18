import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { CreditCard, Languages, LifeBuoy, ListChecks, LogOut, Mic, Repeat2, ShieldCheck, Smartphone, type LucideIcon } from 'lucide-react-native';
import { Avatar, Group, LargeTitle, Row, ShellContent, Switch, Txt } from '@/components/ui';
import { C } from '@/lib/theme';

const ic = (Icon: LucideIcon, color = C.primary) => (
  <View className="h-8 w-8 items-center justify-center rounded-lg bg-muted">
    <Icon size={16} color={color} />
  </View>
);

export default function Settings() {
  const [recordingsEnabled, setRecordingsEnabled] = useState(false);
  return (
    <ShellContent>
      <LargeTitle title="Settings" />
      <Group>
        <Row title="Arjun Khanna" subtitle="+91 98765 43210" left={<Avatar initials="AK" size={48} />} chevron last onPress={() => {}} />
      </Group>
      <Group title="Assistant">
        <Row title="Answering rules" left={ic(ListChecks)} chevron onPress={() => router.push('/home/rules')} />
        <Row title="Forwarding" left={ic(Repeat2)} chevron onPress={() => router.push('/settings/forwarding')} />
        <Row title="Phone setup" left={ic(Smartphone)} chevron onPress={() => router.push('/settings/provider')} />
        <Row title="Voice & language" left={ic(Languages)} right={<Txt className="text-muted-foreground">English (India)</Txt>} chevron last onPress={() => {}} />
      </Group>
      <Group title="Privacy">
        <Row title="Privacy & consent" left={ic(ShieldCheck)} chevron onPress={() => router.push('/settings/privacy')} />
        <Row title="Call recordings" left={ic(Mic)} right={<Switch label="Call recordings" value={recordingsEnabled} onValueChange={setRecordingsEnabled} />} last />
      </Group>
      <Group title="Account">
        <Row title="Plan & billing" left={ic(CreditCard)} chevron onPress={() => router.push('/settings/plan')} />
        <Row title="Help & capabilities" left={ic(LifeBuoy)} chevron onPress={() => router.push('/settings/help')} />
        <Row title="Sign out" left={ic(LogOut, C.destructive)} titleClassName="text-destructive" last onPress={() => router.replace('/')} />
      </Group>
      <Txt className="text-center text-xs text-muted-foreground">Saar v1.4.0</Txt>
    </ShellContent>
  );
}
