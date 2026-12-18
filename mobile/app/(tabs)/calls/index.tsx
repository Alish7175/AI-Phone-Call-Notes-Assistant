import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Bot, ListFilter, Phone, PhoneMissed } from 'lucide-react-native';
import { Avatar, Badge, Button, Field, Group, LargeTitle, Row, Segmented, ShellContent, Txt } from '@/components/ui';
import { callBadge, calls, matches, type CallKind } from '@/lib/data';
import { C } from '@/lib/theme';

type Filter = 'all' | 'missed' | 'ai';
const kindIcon: Record<CallKind, typeof Phone> = { ai: Bot, you: Phone, missed: PhoneMissed };

export default function CallsInbox() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const shown = calls.filter((c) => (filter === 'all' || c.kind === filter) && matches(query, c.name, c.phone));
  const days = ['Today', 'Yesterday'].filter((d) => shown.some((c) => c.day === d));
  return (
    <ShellContent>
      <LargeTitle title="Calls" right={<Button variant="ghost" size="icon" icon={ListFilter} accessibilityLabel="Filter calls" />} />
      <Field placeholder="Search calls" value={query} onChangeText={setQuery} returnKeyType="search" />
      <Segmented
        value={filter}
        onChange={setFilter}
        options={[
          { value: 'all', label: 'All' },
          { value: 'missed', label: 'Missed' },
          { value: 'ai', label: 'AI answered' },
        ]}
      />
      {days.length === 0 ? (
        <Txt className="py-10 text-center text-muted-foreground">No calls match.</Txt>
      ) : (
        days.map((day) => {
          const rows = shown.filter((c) => c.day === day);
          return (
            <Group key={day} title={day}>
              {rows.map((c, i) => {
                const Icon = kindIcon[c.kind];
                const badge = callBadge[c.kind];
                return (
                  <Row
                    key={c.id}
                    title={c.name}
                    subtitle={`${c.phone} · ${c.detail}`}
                    left={
                      <View>
                        <Avatar initials={c.initials} />
                        <View className="absolute -bottom-1 -right-1 h-5 w-5 items-center justify-center rounded-full border border-background bg-card">
                          <Icon size={11} color={c.kind === 'missed' ? C.destructive : C.primary} />
                        </View>
                      </View>
                    }
                    right={
                      <View className="items-end gap-1">
                        <Txt className="text-xs text-muted-foreground">{c.time}</Txt>
                        <Badge label={badge.label} tone={badge.tone} />
                      </View>
                    }
                    chevron
                    last={i === rows.length - 1}
                    onPress={() => router.push('/calls/details')}
                  />
                );
              })}
            </Group>
          );
        })
      )}
    </ShellContent>
  );
}
