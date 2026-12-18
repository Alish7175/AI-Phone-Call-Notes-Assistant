import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Bot } from 'lucide-react-native';
import { Avatar, Badge, Button, Card, Row, SectionTitle, ShellContent, Switch, Txt } from '@/components/ui';
import { calls } from '@/lib/data';
import { C } from '@/lib/theme';

const recent = calls.filter((c) => c.kind !== 'missed');

export default function Home() {
  const [answeringEnabled, setAnsweringEnabled] = useState(true);
  return (
    <ShellContent>
      <View>
        <Txt className="text-3xl font-semibold tracking-tight">Good morning, Arjun</Txt>
        <Txt className="mt-2 text-muted-foreground">Saar is ready when you are.</Txt>
      </View>

      <Card className="gap-5 border-primary/20 bg-accent p-5">
        <View className="flex-row items-start justify-between gap-4">
          <View className="flex-1 flex-row items-center gap-3">
            <View className="h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Bot size={20} color={C.primaryFg} />
            </View>
            <View>
              <Txt className="font-semibold">AI answering</Txt>
              <Txt className="mt-1 text-muted-foreground">{answeringEnabled ? 'Calls are covered 24/7' : 'Saar is paused'}</Txt>
            </View>
          </View>
          <Switch label="AI answering" value={answeringEnabled} onValueChange={setAnsweringEnabled} />
        </View>
        <Button variant="link" label="Manage rules" className="self-start" onPress={() => router.push('/home/rules')} />
      </Card>

      <View className="flex-row gap-4">
        {[
          ['12', 'Calls today'],
          ['3', 'AI answered'],
        ].map(([n, label]) => (
          <Card key={label} className="flex-1">
            <Txt className="text-2xl font-semibold">{n}</Txt>
            <Txt className="mt-1 text-muted-foreground">{label}</Txt>
          </Card>
        ))}
      </View>

      <View className="gap-4">
        <SectionTitle>Recent calls</SectionTitle>
        <View className="overflow-hidden rounded-xl border border-border bg-card">
          {recent.map((c, i) => (
            <Row
              key={c.id}
              title={c.name}
              subtitle={c.day === 'Today' ? `Today, ${c.time}` : c.time}
              left={<Avatar initials={c.initials} />}
              right={
                <View className="items-end gap-1">
                  <Badge label={c.kind === 'ai' ? 'AI answered' : 'You answered'} tone={c.kind === 'ai' ? 'primary' : 'secondary'} />
                  <Txt className="text-xs text-muted-foreground">{c.detail.split(' · ')[1]}</Txt>
                </View>
              }
              chevron
              last={i === recent.length - 1}
              onPress={() => router.push('/calls/details')}
            />
          ))}
        </View>
      </View>

      <Card className="flex-row gap-3">
        <Button label="Add rule" className="flex-1" onPress={() => router.push('/home/new-rule')} />
        <Button variant="secondary" label="Invite a contact" className="flex-1" onPress={() => router.push('/contacts/new')} />
      </Card>
    </ShellContent>
  );
}
