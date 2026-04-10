import { useUser } from '@/src/core/providers/UserProvider';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

export function useProfile() {
  const { user, updateName, signOut } = useUser();
  const [name, setName] = useState(user?.name || '');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (user?.name) setName(user.name);
  }, [user?.name]);

  const handleSaveName = async () => {
    if (!name.trim()) {
      Alert.alert('Atenção', 'O nome não pode estar vazio.');
      return;
    }
    await updateName(name);
    setIsEditing(false);
    Alert.alert('Sucesso', 'Nome atualizado com sucesso!');
  };

  const cancelEditing = () => {
    setName(user?.name || '');
    setIsEditing(false);
  };

  return {
    user,
    name,
    setName,
    isEditing,
    setIsEditing,
    handleSaveName,
    cancelEditing,
    signOut,
  };
}
