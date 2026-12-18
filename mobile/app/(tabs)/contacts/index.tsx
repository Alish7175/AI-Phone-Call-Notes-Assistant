import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Plus, SearchX } from 'lucide-react-native';
import { Avatar, Badge, Button, Field, Group, LargeTitle, Row, ShellContent, Txt } from '@/components/ui';
import { contacts, matches } from '@/lib/data';
import { C } from '@/lib/theme';

export default function Contacts() {
  const [contactQuery, setContactQuery] = useState('');
  const shown = contacts.filter((c) => matches(contactQuery, c.name, c.phone));
  const sections = contactQuery
    ? [{ title: 'Results', rows: shown }]
    : [
        { title: 'Frequently called', rows: contacts.filter((c) => c.frequent) },
        { title: 'All contacts', rows: contacts },
      ];
  return (
    <ShellContent>
      <LargeTitle title="Contacts" right={<Button size="icon" icon={Plus} accessibilityLabel="Add contact" onPress={() => router.push('/contacts/new')} />} />
      <Field placeholder="Search contacts" value={contactQuery} onChangeText={setContactQuery} returnKeyType="search" />
      {contactQuery && shown.length === 0 ? (
        <View className="items-center gap-2 py-12">
          <SearchX size={28} color={C.mutedFg} />
          <Txt className="text-base font-medium">No contacts found</Txt>
          <Txt className="text-muted-foreground">Try a different name or number</Txt>
        </View>
      ) : (
        sections.map((s) => (
          <Group key={s.title} title={s.title}>
            {s.rows.map((c, i) => (
              <Row
                key={c.id}
                title={c.name}
                subtitle={`${c.label} · ${c.phone}`}
                left={<Avatar initials={c.initials} />}
                right={c.vip ? <Badge label="VIP" /> : undefined}
                chevron
                last={i === s.rows.length - 1}
                onPress={() => router.push('/contacts/profile')}
              />
            ))}
          </Group>
        ))
      )}
    </ShellContent>
  );
}
