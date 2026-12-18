import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Phone } from 'lucide-react-native';
import { Avatar, Badge, Button, Group, PushedHeader, Row, ShellContent, Switch, Txt } from '@/components/ui';

export default function ContactProfile() {
  const [letSaarAnswer, setLetSaarAnswer] = useState(true);
  const [shareSummaries, setShareSummaries] = useState(true);
  const [askBeforeForwarding, setAskBeforeForwarding] = useState(false);
  return (
    <ShellContent>
      <PushedHeader back="Contacts" title="Contact" />
      <View className="items-center gap-2">
        <Avatar initials="PS" size={80} />
        <Txt className="mt-2 text-2xl font-semibold tracking-tight">Priya Sharma</Txt>
        <Txt className="text-muted-foreground">Work · +91 98220 11440</Txt>
        <Badge label="VIP" />
      </View>
      <Button size="lg" icon={Phone} label="Call Priya" />
      <Group title="Call preferences">
        <Row title="Let Saar answer" right={<Switch label="Let Saar answer" value={letSaarAnswer} onValueChange={setLetSaarAnswer} />} />
        <Row title="Share summaries" right={<Switch label="Share summaries" value={shareSummaries} onValueChange={setShareSummaries} />} />
        <Row title="Always ask before forwarding" right={<Switch label="Always ask before forwarding" value={askBeforeForwarding} onValueChange={setAskBeforeForwarding} />} last />
      </Group>
      <Group title="Recent calls">
        <Row title="Today, 10:42 AM · AI answered · 2m 18s" chevron onPress={() => router.push('/calls/details')} />
        <Row title="Mon, 4:16 PM · You answered · 4m 02s" chevron last onPress={() => router.push('/calls/details')} />
      </Group>
    </ShellContent>
  );
}
