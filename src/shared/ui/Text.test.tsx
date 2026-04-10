import React from 'react';
import { render } from '../lib/test-utils';
import { Text } from './Text';

describe('Text Component', () => {
  it('renders children correctly', () => {
    const { getByText } = render(<Text>Seniorease Texto</Text>);
    expect(getByText('Seniorease Texto')).toBeTruthy();
  });

  it('applies explicit color override', () => {
    const { getByText } = render(<Text color="#FF0000">Erro</Text>);
    const textNode = getByText('Erro');

    expect(textNode).toBeTruthy();
    expect(textNode.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ color: '#FF0000' })
      ])
    );
  });
});
