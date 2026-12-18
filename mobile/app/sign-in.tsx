import { useState } from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { router } from 'expo-router';
import { Apple } from 'lucide-react-native';
import { Button, Field, Page, PushedHeader, Txt } from '@/components/ui';

export default function SignIn() {
  const [phone, setPhone] = useState('+91 98765 43210');
  return (
    <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Page className="gap-8">
        <PushedHeader back="Back" title="" />
        <View className="gap-3">
          <Txt className="text-3xl font-semibold tracking-tight">Sign in to Saar</Txt>
          <Txt className="text-base text-muted-foreground">Use the number connected to your calls.</Txt>
        </View>
        <View className="gap-4">
          <Field label="Phone number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" autoComplete="tel" textContentType="telephoneNumber" helper="India +91" />
          <Button size="lg" label="Continue" onPress={() => router.push('/connect')} />
          <View className="flex-row items-center gap-3">
            <View className="h-px flex-1 bg-border" />
            <Txt className="text-xs text-muted-foreground">or</Txt>
            <View className="h-px flex-1 bg-border" />
          </View>
          <Button size="lg" variant="outline" icon={Apple} label="Continue with Apple" />
          <Txt className="text-center text-xs text-muted-foreground">Your number is never sold or shared.</Txt>
        </View>
        <View className="flex-1" />
        <Txt className="text-center text-xs leading-5 text-muted-foreground">By continuing, you agree to Saar’s Terms and Privacy Policy.</Txt>
      </Page>
    </KeyboardAvoidingView>
  );
}
