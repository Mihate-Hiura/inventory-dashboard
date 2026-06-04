import { render, screen, fireEvent } from '@testing-library/react';
import { SearchBar } from './search-bar';
import { Theme } from '@radix-ui/themes';
import { useRouter } from 'next/navigation';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => '/dashboard',
}));

describe('SearchBar', () => {
  it('renders with initial value', () => {
    (useRouter as jest.Mock).mockReturnValue({ replace: jest.fn() });
    
    render(
      <Theme>
        <SearchBar initialValue="Civic" />
      </Theme>
    );
    
    expect(screen.getByDisplayValue('Civic')).toBeInTheDocument();
  });

  it('updates URL on search input change', () => {
    const replaceMock = jest.fn();
    (useRouter as jest.Mock).mockReturnValue({ replace: replaceMock });

    render(
      <Theme>
        <SearchBar initialValue="" />
      </Theme>
    );
    
    const input = screen.getByPlaceholderText(/Search make, model, VIN/i);
    fireEvent.change(input, { target: { value: 'Camry' } });

    expect(replaceMock).toHaveBeenCalledWith('/dashboard?search=Camry');
  });

  it('removes search param when input is cleared', () => {
    const replaceMock = jest.fn();
    (useRouter as jest.Mock).mockReturnValue({ replace: replaceMock });
    
    // In search-bar, we initialize searchParams as empty in the mock, so when clearing it should just be empty string or no query.
    render(
      <Theme>
        <SearchBar initialValue="Camry" />
      </Theme>
    );
    
    const input = screen.getByDisplayValue('Camry');
    fireEvent.change(input, { target: { value: '' } });

    expect(replaceMock).toHaveBeenCalledWith('/dashboard?');
  });
});
