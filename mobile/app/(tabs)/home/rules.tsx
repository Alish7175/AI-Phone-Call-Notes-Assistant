import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Ellipsis, GripVertical, Plus, Sparkles } from 'lucide-react-native';
import { Alert, Button, Card, LargeTitle, PushedHeader, ShellContent, Switch, Txt } from '@/components/ui';
import { C } from '@/lib/theme';

export default function Rules() {
  const [afterHours, setAfterHours] = useState(true);
  const [unknownCallers, setUnknownCallers] = useState(false);
  const [vipCallers, setVipCallers] = useState(true);
  const rules = [
    { name: 'After hours', condition: 'Weekdays · 6:00 PM – 9:00 AM', value: afterHours, set: setAfterHours },
    { name: 'Unknown callers', condition: 'Numbers not in Contacts', value: unknownCallers, set: setUnknownCallers },
    { name: 'VIP callers', condition: 'Priya Sharma, Rohan Mehta', value: vipCallers, set: setVipCallers },
  ];
  return (
    <ShellContent>
      <PushedHeader back="Home" title="Rules" />
      <LargeTitle
        title="Answering rules"
        subtitle="Decide who Saar helps, and when."
        right={<Button size="icon" icon={Plus} accessibilityLabel="Add rule" onPress={() => router.push('/home/new-rule')} />}
      />
      <View className="gap-3">
        {rules.map((r) => (
          <Card key={r.name} className="flex-row items-center gap-3">
            {/* shortcut: drag handle is visual only; add reordering (e.g. react-native-draggable-flatlist) when rules persist. */}
            <GripVertical size={18} color={C.mutedFg} />
            <View className="min-w-0 flex-1">
              <Txt className="font-semibold">{r.name}</Txt>
              <Txt className="mt-1 text-xs text-muted-foreground">{r.condition}</Txt>
            </View>
            <Switch label={r.name} value={r.value} onValueChange={r.set} />
            <Button variant="ghost" size="icon" icon={Ellipsis} accessibilityLabel={`More options for ${r.name}`} />
          </Card>
        ))}
      </View>
      <Alert icon={Sparkles}>Saar follows rules in order from top to bottom.</Alert>
    </ShellContent>
  );
}
