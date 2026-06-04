import { render, screen } from '@testing-library/react';
import { VehicleTable } from './vehicle-table';
import { Theme } from '@radix-ui/themes';
import { useRouter } from 'next/navigation';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

const mockVehicles = [
  {
    id: 'v1',
    make: 'Toyota',
    model: 'Camry',
    year: 2022,
    vin: '1T1',
    price: 25000,
    daysInInventory: 45,
    color: 'Silver',
  },
  {
    id: 'v2',
    make: 'Honda',
    model: 'Civic',
    year: 2021,
    vin: '2HG',
    price: 21000,
    daysInInventory: 95,
    color: 'Black',
  }
];

const mockActionTypes = [
  { id: 'act1', name: 'Price Reduction Planned' },
];

describe('VehicleTable', () => {
  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({ refresh: jest.fn() });
  });

  it('renders vehicle data and aging badges correctly', () => {
    render(
      <Theme>
        <VehicleTable 
          vehicles={mockVehicles as any}
          columns={['Vehicle', 'VIN', 'Price', 'Status', 'Recent Action', 'Action']}
          actionTypes={mockActionTypes}
        />
      </Theme>
    );

    expect(screen.getByText('2022 Toyota')).toBeInTheDocument();
    expect(screen.getByText('Camry')).toBeInTheDocument();
    expect(screen.getByText('1T1')).toBeInTheDocument();
    
    expect(screen.getByText('2021 Honda')).toBeInTheDocument();
    expect(screen.getByText('Aging')).toBeInTheDocument();
    expect(screen.getByText('Healthy')).toBeInTheDocument();
  });
});
