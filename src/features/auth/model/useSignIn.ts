import { useUser } from '@/src/core/providers/UserProvider';
import { useState } from 'react';
import { Alert } from 'react-native';

export function useSignIn() {
  const { signIn } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
      return;
    }

    setLoading(true);
    const success = await signIn(email, password);
    setLoading(false);

    if (!success) {
      Alert.alert('Erro', 'E-mail ou senha incorretos. Tente novamente.');
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    loading,
    handleSignIn,
  };
}
