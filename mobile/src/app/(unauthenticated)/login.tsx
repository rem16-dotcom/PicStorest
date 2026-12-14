import axios from '@/api/axios';
import Button from '@/src/components/button';
import Input from '@/src/components/input';
import { colors } from '@/src/theme';
import { useAuth } from '@/contexts/auth-context';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) {
      if (Platform.OS === 'web') window.alert('Please fill in all fields');
      else Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('/login', { email, password });
      await login(response.data.token);
    } catch (error: any) {
      console.log('Login Error:', error.response?.data);
      const msg = error.response?.data?.message || 'Something went wrong. Check your connection.';
      if (Platform.OS === 'web') window.alert(msg);
      else Alert.alert('Login Failed', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingHorizontal: 28, paddingVertical: 24 }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={{ alignItems: 'center', marginBottom: 32 }}>
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                backgroundColor: colors.red,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16,
              }}
            >
              <Text style={{ color: 'white', fontSize: 34, fontWeight: '800' }}>P</Text>
            </View>
            <Text style={{ color: 'white', fontSize: 30, fontWeight: '700', textAlign: 'center' }}>
              WELCOME TO PICSTORESTS!
            </Text>
            <Text style={{ color: colors.textMuted, fontSize: 15, marginTop: 6 }}>Log in to see more</Text>
          </View>

          <View style={{ gap: 14 }}>
            <Input
              label="Email"
              placeholder="Email address"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <Input
              label="Password"
              placeholder="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            <View style={{ marginTop: 8 }}>
              <Button label="Log in" onPress={handleLogin} loading={loading} />
            </View>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 28 }}>
            <Text style={{ color: colors.textMuted }}>Not on PicStorest yet? </Text>
            <TouchableOpacity onPress={() => router.push('/(unauthenticated)/register')}>
              <Text style={{ color: 'white', fontWeight: '700' }}>Sign up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
