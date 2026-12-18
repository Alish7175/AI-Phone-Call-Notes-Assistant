import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Repeat2, TriangleAlert } from 'lucide-react-native';
import { Alert, Button, Card, Field, IconTile, PushedHeader, Select, ShellContent, Switch, Txt } from '@/components/ui';

type After = '15' | '30' | '45' | '60';

export default function Forwarding() {
  const [forwardingEnabled, setForwardingEnabled] = useState(true);
  const [forwardNumber, setForwardNumber] = useState('+91 98765 43210');
  const [forwardAfter, setForwardAfter] = useState<After>('45');
  return (
    <ShellContent>
      <PushedHeader back="Settings" title="Forwarding" />
      <View>
        <Txt className="text-3xl font-semibold tracking-tight">Where should urgent calls go?</Txt>
        <Txt className="mt-2 leading-5 text-muted-foreground">Saar can forward a call when a caller asks for you or a rule requires it.</Txt>
      </View>
      <Card className="flex-row items-center gap-4 border-primary/20 bg-accent p-5">
        <IconTile icon={Repeat2} active={forwardingEnabled} />
        <View className="flex-1">
          <Txt className="font-semibold">{forwardingEnabled ? 'Forwarding is on' : 'Forwarding is off'}</Txt>
          <Txt className="mt-1 text-muted-foreground">{forwardNumber}</Txt>
        </View>
        <Switch label="Forwarding" value={forwardingEnabled} onValueChange={setForwardingEnabled} />
      </Card>
      <Card className="gap-4">
        <Field label="Forwarding number" value={forwardNumber} onChangeText={setForwardNumber} keyboardType="phone-pad" textContentType="telephoneNumber" />
        <Select
          label="Forward after"
          value={forwardAfter}
          onChange={setForwardAfter}
          options={(['15', '30', '45', '60'] as After[]).map((s) => ({ value: s, label: `${s} seconds` }))}
        />
      </Card>
      <Alert icon={TriangleAlert} tone="warning">
        Forwarding may use your carrier’s standard call charges.
      </Alert>
      <Button size="lg" label="Save changes" onPress={() => router.back()} />
    </ShellContent>
  );
}
