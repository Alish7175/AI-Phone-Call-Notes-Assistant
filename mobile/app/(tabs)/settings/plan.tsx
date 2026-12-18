import { View } from 'react-native';
import { Badge, Button, Card, LargeTitle, Progress, PushedHeader, SectionTitle, ShellContent, Txt } from '@/components/ui';

export default function Plan() {
  return (
    <ShellContent>
      <PushedHeader back="Settings" title="Plan" />
      <LargeTitle title="Plan & billing" subtitle="Your calls are covered." />
      <Card className="gap-3 border-primary/30 bg-accent p-5">
        <Badge label="CURRENT PLAN" />
        <Txt className="text-2xl font-semibold">Saar Pro</Txt>
        <Txt className="text-lg font-medium text-primary">₹799 / month</Txt>
        <Txt className="leading-5 text-muted-foreground">Unlimited AI answered calls · 30-day transcript history</Txt>
        <Button variant="outline" label="Manage subscription" className="mt-1" />
      </Card>
      <View className="gap-3">
        <SectionTitle>Usage this month</SectionTitle>
        <Card className="gap-3">
          <View className="flex-row justify-between">
            <Txt className="font-medium">AI minutes</Txt>
            <Txt className="text-muted-foreground">214 of 600 min</Txt>
          </View>
          <Progress value={36} />
        </Card>
        <Card className="flex-row justify-between">
          <Txt className="font-medium">Transcripts stored</Txt>
          <Txt className="text-muted-foreground">18 of 100</Txt>
        </Card>
      </View>
      <Card className="gap-2">
        <Txt className="text-lg font-semibold">Saar Starter</Txt>
        <Txt className="font-medium">₹299 / month</Txt>
        <Txt className="text-muted-foreground">100 AI minutes · 7-day history</Txt>
        <Button variant="outline" label="Compare plans" className="mt-2" />
      </Card>
      <Txt className="text-center text-xs text-muted-foreground">Billing is managed securely through Apple.</Txt>
    </ShellContent>
  );
}
