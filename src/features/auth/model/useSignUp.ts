import { useUser } from '@/src/core/providers/UserProvider';
import { useState } from 'react';
import { Alert } from 'react-native';

export function useSignUp() {
  const { signUp } = useUser();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Atenção', 'As senhas não coincidem. Tente novamente.');
      return;
    }

    if (password.length < 4) {
      Alert.alert('Atenção', 'A senha deve ter pelo menos 4 caracteres.');
      return;
    }

    setLoading(true);
    const success = await signUp(name, email, password);
    setLoading(false);

    if (!success) {
      Alert.alert('Erro', 'Este e-mail já está cadastrado. Tente outro.');
    }
  };

  return {
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    loading,
    handleSignUp,
  };
}
