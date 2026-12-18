import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { Bot, ChevronLeft, Mic, MicOff, PhoneOff, Volume2, type LucideIcon } from 'lucide-react-native';
import { Avatar, Button, Page, Txt, cn } from '@/components/ui';
import { C } from '@/lib/theme';

function CallControl({ icon: Icon, label, onPress, className, color = C.fg, selected }: { icon: LucideIcon; label: string; onPress?: () => void; className?: string; color?: string; selected?: boolean }) {
  return (
    <View className="items-center gap-2">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={selected === undefined ? undefined : { selected }}
        onPress={onPress}
        className={cn('h-16 w-16 items-center justify-center rounded-full border border-foreground/15 bg-foreground/10 active:opacity-80', className)}
      >
        <Icon size={22} color={color} />
      </Pressable>
      <Txt className="text-xs text-foreground/70">{label}</Txt>
    </View>
  );
}

export default function LiveCall() {
  const [muted, setMuted] = useState(false);
  return (
    <Page>
      <View className="flex-row items-center justify-between">
        <Pressable accessibilityRole="button" onPress={() => router.back()} className="flex-row items-center gap-2" hitSlop={8}>
          <ChevronLeft size={20} color={C.fg} />
          <Txt>Minimize</Txt>
        </Pressable>
        <Txt className="text-xs font-medium tracking-widest text-foreground/50">LIVE</Txt>
      </View>

      <View className="flex-1 items-center justify-center gap-4 py-8">
        <Avatar initials="PS" size={112} className="bg-primary/20" />
        <View className="items-center">
          <Txt className="text-2xl font-semibold tracking-tight">Priya Sharma</Txt>
          <Txt className="mt-2 text-foreground/60">+91 98220 11440</Txt>
          <View className="mt-2 flex-row items-center gap-2">
            <Bot size={16} color={C.primary} />
            <Txt className="text-primary">Saar is answering</Txt>
          </View>
        </View>

        <Pressable accessibilityRole="button" accessibilityLabel="Open live transcript" onPress={() => router.push('/live-transcript')} className="mt-6 w-full gap-4 rounded-xl border border-foreground/10 bg-foreground/5 p-5">
          <View className="flex-row items-center justify-between">
            <Txt className="font-mono text-2xl tracking-tight">02:18</Txt>
            <Txt className="text-foreground/70">Call in progress</Txt>
          </View>
          <Txt className="text-xs leading-5 text-foreground/50">Caller has been notified that an AI assistant is answering.</Txt>
          <View className="gap-3">
            <View className="flex-row gap-3">
              <Txt className="w-12 font-medium text-primary">Saar</Txt>
              <Txt numberOfLines={1} className="flex-1 text-foreground/75">I’ll pass that along.</Txt>
            </View>
            <View className="flex-row gap-3">
              <Txt className="w-12 font-medium text-foreground/60">Priya</Txt>
              <Txt numberOfLines={1} className="flex-1 text-foreground/75">Please send him the deck before 11.</Txt>
            </View>
          </View>
        </Pressable>
      </View>

      <View className="flex-row justify-center gap-8">
        <CallControl
          icon={muted ? MicOff : Mic}
          label={muted ? 'Muted' : 'Mute'}
          selected={muted}
          onPress={() => setMuted(!muted)}
          className={muted ? 'bg-primary' : undefined}
          color={muted ? C.primaryFg : C.fg}
        />
        <CallControl icon={Volume2} label="Speaker" />
        <CallControl icon={PhoneOff} label="End call" className="border-0 bg-destructive" color="#fff" onPress={() => router.back()} />
      </View>
      <Button variant="outline" size="lg" label="Take over call" className="mt-8" />
    </Page>
  );
}
