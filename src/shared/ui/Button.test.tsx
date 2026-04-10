import { fireEvent } from '@testing-library/react-native';
import React from 'react';
import { render } from '../lib/test-utils';
import { Button } from './Button';

describe('Button', () => {
  it('renders correctly with given title', () => {
    const { getByText } = render(<Button title="Clique Aqui" />);
    expect(getByText('Clique Aqui')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPressMock = jest.fn();
    const { getByText } = render(<Button title="Test" onPress={onPressMock} />);

    fireEvent.press(getByText('Test'));
    expect(onPressMock).toHaveBeenCalled();
  });

  it('shows as loading', () => {
    const { toJSON } = render(<Button title="Loading" loading />);
    expect(toJSON()).toBeTruthy();
  });

  it('disables pressing when disabled', () => {
    const onPressMock = jest.fn();
    const { getByText } = render(<Button title="Disabled" disabled onPress={onPressMock} />);

    fireEvent.press(getByText('Disabled'));
    expect(onPressMock).not.toHaveBeenCalled();
  });
});
