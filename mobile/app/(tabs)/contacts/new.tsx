import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { UserPlus } from 'lucide-react-native';
import { Button, Field, Group, IconTile, PushedHeader, Row, Select, ShellContent, Switch, Txt } from '@/components/ui';

type Relationship = 'work' | 'personal' | 'family';

export default function AddContact() {
  const [name, setName] = useState('Kabir Singh');
  const [phone, setPhone] = useState('+91 90123 66789');
  const [relationship, setRelationship] = useState<Relationship>('work');
  const [letAnswer, setLetAnswer] = useState(true);
  const [sendSummary, setSendSummary] = useState(true);
  const [forwardUrgent, setForwardUrgent] = useState(false);
  return (
    <ShellContent>
      <PushedHeader back="Contacts" title="New contact" />
      <View>
        <Txt className="text-3xl font-semibold tracking-tight">Add a trusted caller</Txt>
        <Txt className="mt-2 text-muted-foreground">Saar uses these preferences whenever this person calls.</Txt>
      </View>
      <View className="flex-row items-center gap-4">
        <IconTile icon={UserPlus} size={64} />
        <Button variant="outline" size="sm" label="Add photo" />
      </View>
      <View className="gap-4">
        <Field label="Full name" value={name} onChangeText={setName} autoComplete="name" textContentType="name" />
        <Field label="Phone number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" textContentType="telephoneNumber" />
        <Select
          label="Relationship"
          value={relationship}
          onChange={setRelationship}
          options={[
            { value: 'work', label: 'Work' },
            { value: 'personal', label: 'Personal' },
            { value: 'family', label: 'Family' },
          ]}
        />
      </View>
      <Group title="Call preferences">
        <Row title="Let Saar answer" right={<Switch label="Let Saar answer" value={letAnswer} onValueChange={setLetAnswer} />} />
        <Row title="Send me a summary" right={<Switch label="Send me a summary" value={sendSummary} onValueChange={setSendSummary} />} />
        <Row title="Forward urgent calls" right={<Switch label="Forward urgent calls" value={forwardUrgent} onValueChange={setForwardUrgent} />} last />
      </Group>
      <Button size="lg" label="Save contact" onPress={() => router.back()} />
    </ShellContent>
  );
}
