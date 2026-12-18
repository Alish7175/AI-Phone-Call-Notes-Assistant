import { useState, type ReactNode } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  Switch as RNSwitch,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Check, ChevronDown, ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react-native';
import { twMerge } from 'tailwind-merge';
import { C } from '@/lib/theme';

export const cn = (...c: (string | false | undefined)[]) => twMerge(c.filter(Boolean).join(' '));

export function Txt({ className, ...p }: React.ComponentProps<typeof Text>) {
  return <Text className={cn('text-sm text-foreground', className)} {...p} />;
}

/** Full-screen page with no tab shell (onboarding, live call). */
export function Page({ children, className, scroll = true }: { children: ReactNode; className?: string; scroll?: boolean }) {
  const body = <View className={cn('flex-1 px-6 py-6', className)}>{children}</View>;
  return (
    <SafeAreaView className="flex-1 bg-background">
      {scroll ? <ScrollView contentContainerClassName="flex-grow">{body}</ScrollView> : body}
    </SafeAreaView>
  );
}

/** Scrollable content area inside the tab shell. */
export function ShellContent({ children }: { children: ReactNode }) {
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="gap-6 px-5 pb-10 pt-6" keyboardShouldPersistTaps="handled">
      {children}
    </ScrollView>
  );
}

export function LargeTitle({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  return (
    <View className="flex-row items-start justify-between gap-4">
      <View className="flex-1">
        <Txt className="text-3xl font-semibold tracking-tight">{title}</Txt>
        {subtitle ? <Txt className="mt-2 text-muted-foreground">{subtitle}</Txt> : null}
      </View>
      {right}
    </View>
  );
}

/** In-content back row used by pushed screens ("< Settings   Forwarding"). */
export function PushedHeader({ back, title, right }: { back: string; title: string; right?: ReactNode }) {
  return (
    <View className="h-10 flex-row items-center justify-between">
      <Pressable accessibilityRole="button" accessibilityLabel={`Back to ${back}`} onPress={() => router.back()} className="z-10 max-w-[30%] flex-row items-center gap-1" hitSlop={8}>
        <ChevronLeft size={20} color={C.primary} />
        <Txt numberOfLines={1} className="shrink text-base text-primary">
          {back}
        </Txt>
      </Pressable>
      <Txt numberOfLines={1} className="absolute left-[30%] right-[30%] text-center text-base font-semibold" pointerEvents="none">
        {title}
      </Txt>
      <View className="min-w-8 items-end">{right}</View>
    </View>
  );
}

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link';
const btn: Record<Variant, [string, string, string]> = {
  primary: ['bg-primary', 'text-primary-foreground', C.primaryFg],
  secondary: ['bg-secondary', 'text-secondary-foreground', C.fg],
  outline: ['border border-input bg-transparent', 'text-foreground', C.fg],
  ghost: ['bg-transparent', 'text-foreground', C.fg],
  destructive: ['bg-destructive', 'text-white', '#fff'],
  link: ['bg-transparent px-0 h-auto', 'text-primary', C.primary],
};

export function Button({
  label,
  icon: Icon,
  variant = 'primary',
  size = 'md',
  onPress,
  className,
  textClassName,
  accessibilityLabel,
}: {
  label?: string;
  icon?: LucideIcon;
  variant?: Variant;
  size?: 'sm' | 'md' | 'lg' | 'icon';
  onPress?: () => void;
  className?: string;
  textClassName?: string;
  accessibilityLabel?: string;
}) {
  const [bg, fg, iconColor] = btn[variant];
  const sz = { sm: 'h-8 px-3', md: 'h-10 px-4', lg: 'h-12 px-4 rounded-xl', icon: 'h-10 w-10 rounded-full px-0' }[size];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      onPress={onPress}
      className={cn('flex-row items-center justify-center gap-2 rounded-lg active:opacity-80', sz, bg, className)}
    >
      {Icon ? <Icon size={18} color={iconColor} /> : null}
      {label ? <Txt className={cn('font-medium', fg, textClassName)}>{label}</Txt> : null}
    </Pressable>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <View className={cn('rounded-xl border border-border bg-card p-4', className)}>{children}</View>;
}

export function Switch({ value, onValueChange, label }: { value: boolean; onValueChange: (v: boolean) => void; label: string }) {
  return (
    <RNSwitch
      accessibilityLabel={label}
      value={value}
      onValueChange={onValueChange}
      trackColor={{ false: C.input, true: C.primary }}
      thumbColor="#ffffff"
      ios_backgroundColor={C.input}
    />
  );
}

export function Field({ label, helper, className, ...input }: TextInputProps & { label?: string; helper?: string }) {
  return (
    <View className="gap-2">
      {label ? <Txt className="font-medium">{label}</Txt> : null}
      <TextInput
        accessibilityLabel={label ?? input.placeholder}
        placeholderTextColor={C.mutedFg}
        className={cn('h-11 rounded-lg border border-input bg-card px-3 text-base text-foreground', className)}
        {...input}
      />
      {helper ? <Txt className="text-xs text-muted-foreground">{helper}</Txt> : null}
    </View>
  );
}

const tones = {
  primary: ['bg-primary/15', 'text-primary'],
  secondary: ['bg-secondary', 'text-secondary-foreground'],
  success: ['bg-success/15', 'text-success'],
  destructive: ['bg-destructive/15', 'text-destructive'],
} as const;
export type Tone = keyof typeof tones;

export function Badge({ label, tone = 'primary' }: { label: string; tone?: Tone }) {
  return (
    <View className={cn('self-start rounded-md px-2 py-0.5', tones[tone][0])}>
      <Txt className={cn('text-xs font-medium', tones[tone][1])}>{label}</Txt>
    </View>
  );
}

export function Avatar({ initials, size = 40, className }: { initials: string; size?: number; className?: string }) {
  return (
    <View style={{ width: size, height: size }} className={cn('items-center justify-center rounded-full bg-accent', className)}>
      <Txt style={{ fontSize: size * 0.35 }} className="font-medium text-accent-foreground">
        {initials}
      </Txt>
    </View>
  );
}

export function Progress({ value }: { value: number }) {
  return (
    <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: value }} className="h-1.5 w-full overflow-hidden rounded-full bg-primary/20">
      <View style={{ width: `${value}%` }} className="h-full rounded-full bg-primary" />
    </View>
  );
}

export function Segmented<T extends string>({ options, value, onChange }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <View accessibilityRole="tablist" className="flex-row rounded-lg bg-muted p-1">
      {options.map((o) => (
        <Pressable
          key={o.value}
          accessibilityRole="tab"
          accessibilityState={{ selected: value === o.value }}
          onPress={() => onChange(o.value)}
          className={cn('h-8 flex-1 items-center justify-center rounded-md', value === o.value && 'bg-accent')}
        >
          <Txt className={cn('font-medium', value !== o.value && 'text-muted-foreground')}>{o.label}</Txt>
        </Pressable>
      ))}
    </View>
  );
}

export function Radio({ selected }: { selected: boolean }) {
  return (
    <View className={cn('h-5 w-5 items-center justify-center rounded-full border', selected ? 'border-primary' : 'border-input')}>
      {selected ? <View className="h-2.5 w-2.5 rounded-full bg-primary" /> : null}
    </View>
  );
}

export function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked }}
      onPress={() => onChange(!checked)}
      hitSlop={8}
      className={cn('h-5 w-5 items-center justify-center rounded border', checked ? 'border-primary bg-primary' : 'border-input')}
    >
      {checked ? <Check size={14} color={C.primaryFg} /> : null}
    </Pressable>
  );
}

export function Select<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  const [open, setOpen] = useState(false);
  const current = options.find((o) => o.value === value)?.label ?? '';
  return (
    <View className="gap-2">
      <Txt className="font-medium">{label}</Txt>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${current}`}
        onPress={() => setOpen(true)}
        className="h-11 flex-row items-center justify-between rounded-lg border border-input bg-card px-3"
      >
        <Txt className="text-base">{current}</Txt>
        <ChevronDown size={18} color={C.mutedFg} />
      </Pressable>
      <Modal transparent visible={open} animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable className="flex-1 justify-end bg-black/60" onPress={() => setOpen(false)}>
          <View className="gap-1 rounded-t-2xl border border-border bg-card p-4 pb-10">
            <Txt className="mb-2 font-semibold text-muted-foreground">{label}</Txt>
            {options.map((o) => (
              <Pressable
                key={o.value}
                accessibilityRole="button"
                onPress={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
                className="h-12 flex-row items-center justify-between rounded-lg px-3 active:bg-accent"
              >
                <Txt className="text-base">{o.label}</Txt>
                {o.value === value ? <Check size={18} color={C.primary} /> : null}
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

export function Accordion({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <View className="border-b border-border">
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={() => setOpen(!open)} className="flex-row items-center justify-between py-4">
        <Txt className="font-medium">{title}</Txt>
        <View style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }}>
          <ChevronDown size={18} color={C.mutedFg} />
        </View>
      </Pressable>
      {open ? <View className="pb-4">{children}</View> : null}
    </View>
  );
}

export function Alert({ icon: Icon, children, tone = 'muted' }: { icon: LucideIcon; children: ReactNode; tone?: 'muted' | 'warning' }) {
  const warn = tone === 'warning';
  return (
    <View accessibilityRole="alert" className={cn('flex-row items-start gap-3 rounded-lg p-4', warn ? 'border border-warning/30 bg-warning/10' : 'bg-muted')}>
      <Icon size={18} color={warn ? C.warning : C.mutedFg} />
      <Txt className={cn('flex-1 leading-5', warn ? 'text-warning' : 'text-muted-foreground')}>{children}</Txt>
    </View>
  );
}

export function IconTile({ icon: Icon, active = true, size = 40 }: { icon: LucideIcon; active?: boolean; size?: number }) {
  return (
    <View style={{ width: size, height: size }} className={cn('items-center justify-center rounded-lg', active ? 'bg-primary/20' : 'bg-muted')}>
      <Icon size={size / 2} color={active ? C.primary : C.mutedFg} />
    </View>
  );
}

/** Inset grouped list (iOS style). Children are <Row>s. */
export function Group({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <View className="gap-2">
      {title ? <Txt className="px-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">{title}</Txt> : null}
      <View className="overflow-hidden rounded-xl border border-border bg-card">{children}</View>
    </View>
  );
}

export function Row({
  title,
  subtitle,
  left,
  right,
  chevron,
  onPress,
  last,
  titleClassName,
}: {
  title: string;
  subtitle?: string;
  left?: ReactNode;
  right?: ReactNode;
  chevron?: boolean;
  onPress?: () => void;
  last?: boolean;
  titleClassName?: string;
}) {
  return (
    <Pressable
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      onPress={onPress}
      className={cn('min-h-14 flex-row items-center gap-3 px-4 py-3 active:bg-accent', !last && 'border-b border-border')}
    >
      {left}
      <View className="min-w-0 flex-1">
        <Txt numberOfLines={1} className={cn('font-medium', titleClassName)}>
          {title}
        </Txt>
        {subtitle ? (
          <Txt numberOfLines={1} className="mt-0.5 text-xs text-muted-foreground">
            {subtitle}
          </Txt>
        ) : null}
      </View>
      {right}
      {chevron ? <ChevronRight size={16} color={C.mutedFg} /> : null}
    </Pressable>
  );
}

export function SectionTitle({ children }: { children: string }) {
  return <Txt className="text-lg font-semibold tracking-tight">{children}</Txt>;
}
