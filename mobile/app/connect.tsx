import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Bell, Mic, PhoneCall, ShieldCheck, type LucideIcon } from 'lucide-react-native';
import { Alert, Button, IconTile, Page, Progress, Switch, Txt, cn } from '@/components/ui';

function SetupCard({ icon, title, body, value, onChange }: { icon: LucideIcon; title: string; body: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <View className={cn('flex-row items-center gap-4 rounded-xl border p-4', value ? 'border-primary/20 bg-primary/10' : 'border-border bg-card')}>
      <IconTile icon={icon} active={value} />
      <View className="min-w-0 flex-1 gap-1">
        <Txt className="text-base font-medium">{title}</Txt>
        <Txt className="text-muted-foreground">{body}</Txt>
      </View>
      <Switch label={title} value={value} onValueChange={onChange} />
    </View>
  );
}

export default function Connect() {
  const [callAccess, setCallAccess] = useState(true);
  const [microphone, setMicrophone] = useState(true);
  const [notifications, setNotifications] = useState(false);
  return (
    <Page className="gap-6">
      <View className="gap-3">
        <Txt className="font-medium text-muted-foreground">Step 1 of 3</Txt>
        <Progress value={33} />
      </View>
      <View className="gap-3">
        <Txt className="text-3xl font-semibold tracking-tight">Let Saar take the first hello.</Txt>
        <Txt className="text-base leading-6 text-muted-foreground">A few permissions help Saar answer reliably. You can change these anytime.</Txt>
      </View>
      <View className="gap-4">
        <SetupCard icon={PhoneCall} title="Call access" body="Answer and route calls" value={callAccess} onChange={setCallAccess} />
        <SetupCard icon={Mic} title="Microphone" body="Talk naturally with callers" value={microphone} onChange={setMicrophone} />
        <SetupCard icon={Bell} title="Notifications" body="Know when Saar handled a call" value={notifications} onChange={setNotifications} />
      </View>
      <Alert icon={ShieldCheck}>Saar only listens during calls you allow it to answer.</Alert>
      <View className="flex-1" />
      <Button size="lg" label="Continue" onPress={() => router.replace('/home')} />
    </Page>
  );
}
