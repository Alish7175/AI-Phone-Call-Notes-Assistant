import { useState } from 'react';
import { View } from 'react-native';
import { CircleCheck, CirclePlay, Info, MessageCircle, WavesHorizontal } from 'lucide-react-native';
import { Alert, Card, Field, Group, IconTile, PushedHeader, Row, ShellContent, Txt } from '@/components/ui';
import { C } from '@/lib/theme';

const actions = [
  { icon: CirclePlay, title: 'Getting started', body: 'Connect your number and make your first test call' },
  { icon: WavesHorizontal, title: 'Call quality', body: 'Troubleshoot forwarding, audio, or caller ID' },
  { icon: MessageCircle, title: 'Contact support', body: 'We usually reply within a few hours' },
];

export default function Help() {
  const [helpQuery, setHelpQuery] = useState('');
  return (
    <ShellContent>
      <PushedHeader back="Settings" title="Help" />
      <Txt className="text-3xl font-semibold tracking-tight">How can we help?</Txt>
      <Field placeholder="Search help" value={helpQuery} onChangeText={setHelpQuery} returnKeyType="search" />
      {helpQuery ? (
        <Card className="items-center gap-1 py-6">
          <Txt className="font-medium">No matching help articles yet</Txt>
          <Txt className="text-muted-foreground">Try “forwarding” or “transcript”.</Txt>
        </Card>
      ) : null}
      <View className="gap-3">
        {actions.map((a) => (
          <Card key={a.title} className="flex-row items-center gap-4">
            <IconTile icon={a.icon} />
            <View className="flex-1">
              <Txt className="font-semibold">{a.title}</Txt>
              <Txt className="mt-1 text-muted-foreground">{a.body}</Txt>
            </View>
          </Card>
        ))}
      </View>
      <Group title="What Saar supports">
        {['Incoming calls', 'Indian mobile numbers', 'Call summaries', 'English and Hindi'].map((s, i, arr) => (
          <Row key={s} title={s} left={<CircleCheck size={18} color={C.success} />} last={i === arr.length - 1} />
        ))}
      </Group>
      <Alert icon={Info}>Saar cannot place outbound calls or replace emergency services.</Alert>
    </ShellContent>
  );
}
