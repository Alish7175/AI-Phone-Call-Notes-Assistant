import { useState } from 'react';
import { View } from 'react-native';
import { ShieldCheck } from 'lucide-react-native';
import { Accordion, Button, Card, Group, PushedHeader, Row, ShellContent, Switch, Txt } from '@/components/ui';
import { C } from '@/lib/theme';

const faq = [
  ['What Saar hears', 'Saar processes audio only while answering an active call.'],
  ['What Saar stores', 'Transcripts and summaries stay for 30 days on your plan.'],
  ['Recordings', 'Recordings are off by default and can be deleted anytime.'],
  ['Your caller’s choice', 'Callers can ask to speak to you or end the call.'],
];

export default function Privacy() {
  const [consentNotice, setConsentNotice] = useState(true);
  return (
    <ShellContent>
      <PushedHeader back="Settings" title="Privacy" />
      <View>
        <Txt className="text-3xl font-semibold tracking-tight">You’re in control</Txt>
        <Txt className="mt-2 leading-5 text-muted-foreground">Saar is designed to handle calls without keeping more than you choose.</Txt>
      </View>
      <Card className="flex-row items-start gap-3 border-success/30 bg-success/10">
        <ShieldCheck size={20} color={C.success} />
        <View className="flex-1">
          <Txt className="font-semibold text-success">{consentNotice ? 'Consent is on' : 'Consent is off'}</Txt>
          <Txt className="mt-1 text-foreground/80">Callers hear a short notice when Saar answers.</Txt>
        </View>
      </Card>
      <View>
        {faq.map(([q, a], i) => (
          <Accordion key={q} title={q} defaultOpen={i === 0}>
            <Txt className="leading-5 text-muted-foreground">{a}</Txt>
          </Accordion>
        ))}
      </View>
      <Group>
        <Row title="Include consent notice" right={<Switch label="Include consent notice" value={consentNotice} onValueChange={setConsentNotice} />} last />
      </Group>
      <View className="gap-2">
        {/* shortcut: no handler yet; must show a confirm dialog before deleting once a backend exists. */}
        <Button variant="outline" label="Delete all call data" className="border-destructive/50" textClassName="text-destructive" />
        <Txt className="text-center text-xs text-muted-foreground">This cannot be undone.</Txt>
      </View>
    </ShellContent>
  );
}
