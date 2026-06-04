import { VehicleService } from './vehicle-service';
import { ApiUrl } from '@/enum/api-url.enum';
import { HttpService } from '../http-service/http-service';
import { actionService } from '../action-service/action-service';
import { Vehicle } from '@/constants/vehicle.constants';

jest.mock('../http-service/http-service');
jest.mock('../action-service/action-service', () => ({
  actionService: {
    create: jest.fn(),
  }
}));

describe('VehicleService', () => {
  let vehicleService: VehicleService;

  beforeEach(() => {
    vehicleService = new VehicleService();
    jest.clearAllMocks();
  });

  it('calls HttpService.get with correct ApiUrl and params', async () => {
    const mockVehicles = [{ id: 'v1', makeId: 'mk1' }];
    (HttpService.prototype.get as jest.Mock).mockResolvedValue(mockVehicles);

    const params = { makeId: 'mk1' };
    const result = await vehicleService.getAll(params);

    expect(HttpService.prototype.get).toHaveBeenCalledWith(ApiUrl.VEHICLES, { params });
    expect(result).toEqual(mockVehicles);
  });

  it('logs action and updates vehicle', async () => {
    const mockVehicle = { id: 'v1', actionId: null } as unknown as Vehicle;
    const mockActionType = { id: 'at1', name: 'Test Action' };
    const mockAction = { id: 'act1', name: 'Test Action', note: 'Testing', dateLogged: 'date' };
    
    (HttpService.prototype.get as jest.Mock).mockResolvedValue(mockVehicle);
    (actionService.create as jest.Mock).mockResolvedValue(mockAction);
    (HttpService.prototype.patch as jest.Mock).mockResolvedValue({ ...mockVehicle, actionId: 'act1' });

    const result = await vehicleService.logAction('v1', mockActionType, 'Testing');

    expect(HttpService.prototype.get).toHaveBeenCalledWith(`${ApiUrl.VEHICLES}/v1`);
    expect(actionService.create).toHaveBeenCalledWith(mockActionType, 'Testing');
    expect(HttpService.prototype.patch).toHaveBeenCalledWith(
      `${ApiUrl.VEHICLES}/v1`,
      expect.objectContaining({ actionId: 'act1' })
    );
    expect(result?.actionId).toBe('act1');
  });

  it('returns null if logAction fails', async () => {
    (HttpService.prototype.get as jest.Mock).mockRejectedValue(new Error('Network error'));
    
    const result = await vehicleService.logAction('v1', { id: 'at1', name: 'A' }, 'Note');
    
    expect(result).toBeNull();
  });
});
