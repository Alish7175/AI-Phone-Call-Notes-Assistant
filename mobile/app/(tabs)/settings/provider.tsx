import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { ChevronRight, CircleCheck, PhoneIncoming } from 'lucide-react-native';
import { Badge, Button, Card, PushedHeader, Radio, ShellContent, Txt, cn } from '@/components/ui';
import { C } from '@/lib/theme';

type Provider = 'airtel' | 'jio' | 'vi';
const providers: { value: Provider; name: string; status: string; connected?: boolean }[] = [
  { value: 'airtel', name: 'Airtel', status: 'Connected · +91 98765 43210', connected: true },
  { value: 'jio', name: 'Jio', status: 'Ready to connect' },
  { value: 'vi', name: 'Vi', status: 'Ready to connect' },
];

export default function Provider() {
  const [provider, setProvider] = useState<Provider>('airtel');
  return (
    <ShellContent>
      <PushedHeader back="Settings" title="Phone setup" />
      <View>
        <Txt className="text-3xl font-semibold tracking-tight">Connect your phone provider</Txt>
        <Txt className="mt-2 leading-5 text-muted-foreground">Saar works with supported Indian mobile providers. Choose one to check your connection.</Txt>
      </View>
      <View accessibilityRole="radiogroup" className="gap-3">
        {providers.map((p) => {
          const selected = provider === p.value;
          return (
            <Pressable
              key={p.value}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              onPress={() => setProvider(p.value)}
              className={cn('flex-row items-center gap-3 rounded-xl border p-4', selected ? 'border-primary/40 bg-primary/10' : 'border-border bg-card')}
            >
              <Radio selected={selected} />
              <View className="flex-1">
                <Txt className="text-base font-semibold">{p.name}</Txt>
                <Txt className="mt-1 text-xs text-muted-foreground">{p.status}</Txt>
              </View>
              {p.connected ? (
                <View className="flex-row items-center gap-2">
                  <Badge label="Connected" tone="success" />
                  <CircleCheck size={18} color={C.success} />
                </View>
              ) : (
                <ChevronRight size={16} color={C.mutedFg} />
              )}
            </Pressable>
          );
        })}
      </View>
      <Button variant="outline" size="sm" icon={PhoneIncoming} label="Test incoming call" className="self-start" />
      <Card className="gap-3 bg-muted">
        <Txt className="font-semibold">Supported capabilities</Txt>
        {['Incoming calls', 'Call forwarding', 'Caller ID'].map((c) => (
          <View key={c} className="flex-row items-center gap-3">
            <CircleCheck size={16} color={C.success} />
            <Txt>{c}</Txt>
          </View>
        ))}
      </Card>
    </ShellContent>
  );
}
