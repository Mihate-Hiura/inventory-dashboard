import { render, screen } from '@testing-library/react';
import { StatusCard } from './status-card';
import { Theme } from '@radix-ui/themes';

describe('StatusCard', () => {
  it('renders title and content correctly', () => {
    render(
      <Theme>
        <StatusCard title="Total Vehicles" content="100" />
      </Theme>
    );
    
    expect(screen.getByText('Total Vehicles')).toBeInTheDocument();
    expect(screen.getByText('100')).toBeInTheDocument();
  });
});
