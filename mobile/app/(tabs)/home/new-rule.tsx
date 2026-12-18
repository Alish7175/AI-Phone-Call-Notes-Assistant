import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { Avatar, Button, Checkbox, Group, PushedHeader, Radio, Row, ShellContent, Switch, Txt, cn } from '@/components/ui';

type RuleType = 'afterHours' | 'unknown' | 'specific';
const options: { value: RuleType; title: string; body: string }[] = [
  { value: 'afterHours', title: 'After hours', body: 'Weekdays 6:00 PM – 9:00 AM' },
  { value: 'unknown', title: 'Unknown callers', body: 'Numbers not in Contacts' },
  { value: 'specific', title: 'Specific contacts', body: 'Choose people from your address book' },
];

export default function NewRule() {
  const [ruleType, setRuleType] = useState<RuleType>('specific');
  const [vipPriya, setVipPriya] = useState(true);
  const [vipRohan, setVipRohan] = useState(false);
  const [askForwarding, setAskForwarding] = useState(false);
  return (
    <ShellContent>
      <PushedHeader back="Answering rules" title="New rule" />
      <Txt className="text-3xl font-semibold tracking-tight">When should Saar answer?</Txt>
      <View accessibilityRole="radiogroup" className="gap-3">
        {options.map((o) => {
          const selected = ruleType === o.value;
          return (
            <Pressable
              key={o.value}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              onPress={() => setRuleType(o.value)}
              className={cn('flex-row items-start gap-3 rounded-xl border p-4', selected ? 'border-primary/40 bg-primary/10' : 'border-border bg-card')}
            >
              <View className="pt-0.5">
                <Radio selected={selected} />
              </View>
              <View className="flex-1">
                <Txt className="font-medium">{o.title}</Txt>
                <Txt className="mt-1 text-muted-foreground">{o.body}</Txt>
              </View>
            </Pressable>
          );
        })}
      </View>
      {ruleType === 'specific' ? (
        <Group title="Contacts">
          <Row title="Priya Sharma" subtitle="VIP · Work" left={<Avatar initials="PS" />} right={<Checkbox label="Priya Sharma" checked={vipPriya} onChange={setVipPriya} />} />
          <Row title="Rohan Mehta" subtitle="Work" left={<Avatar initials="RM" />} right={<Checkbox label="Rohan Mehta" checked={vipRohan} onChange={setVipRohan} />} last />
        </Group>
      ) : null}
      <Group>
        <Row title="Ask before forwarding" right={<Switch label="Ask before forwarding" value={askForwarding} onValueChange={setAskForwarding} />} last />
      </Group>
      <Button size="lg" label="Save rule" onPress={() => router.back()} />
    </ShellContent>
  );
}
