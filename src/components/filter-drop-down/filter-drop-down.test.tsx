import { render, screen, fireEvent} from '@testing-library/react';
import { FilterDropDown, FilterProps } from './filter-drop-down';
import { Theme } from '@radix-ui/themes';
import { useRouter } from 'next/navigation';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => '/dashboard',
}));

const mockFilters: FilterProps[] = [
  {
    name: 'Make',
    paramName: 'make',
    value: 'all',
    options: [{ id: 'mk1', name: 'Toyota' }],
    placeholder: 'All Makes',
  }
];

describe('FilterDropDown', () => {
  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({ replace: jest.fn() });
  });

  it('renders filters button', () => {
    render(
      <Theme>
        <FilterDropDown filters={mockFilters} />
      </Theme>
    );

    expect(screen.getByText(/Filters/i)).toBeInTheDocument();
  });

  it('displays popover with options when clicked', async () => {
    render(
      <Theme>
        <FilterDropDown filters={mockFilters} />
      </Theme>
    );

    const button = screen.getByText(/Filters/i);
    fireEvent.click(button);

    expect(screen.getByText('Make')).toBeInTheDocument();
    
    const trigger = screen.getByRole('combobox');
    expect(trigger).toBeInTheDocument();
  });
});
