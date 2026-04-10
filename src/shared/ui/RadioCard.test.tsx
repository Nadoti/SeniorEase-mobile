import { fireEvent } from '@testing-library/react-native';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { render } from '../lib/test-utils';
import { RadioCard } from './RadioCard';

jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(),
  ImpactFeedbackStyle: { Light: 'light' }
}));

describe('RadioCard Component', () => {
  it('renders correctly with given label', () => {
    const { getByText } = render(
      <RadioCard label="Opção 1" selected={false} onPress={jest.fn()} />
    );
    expect(getByText('Opção 1')).toBeTruthy();
  });

  it('renders description if provided', () => {
    const { getByText } = render(
      <RadioCard
        label="Opção 2"
        description="Descrição de teste"
        selected={false}
        onPress={jest.fn()}
      />
    );
    expect(getByText('Descrição de teste')).toBeTruthy();
  });

  it('calls onPress when tapped', () => {
    const onPressMock = jest.fn();
    const { getByRole } = render(
      <RadioCard label="Tap me" selected={false} onPress={onPressMock} />
    );

    fireEvent.press(getByRole('radio'));
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it('triggers haptic feedback when pressed', () => {
    const { getByRole } = render(
      <RadioCard label="Haptic" selected={false} onPress={jest.fn()} />
    );

    fireEvent.press(getByRole('radio'));
    expect(Haptics.impactAsync).toHaveBeenCalled();
  });
});
