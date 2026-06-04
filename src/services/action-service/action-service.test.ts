import { ActionService } from './action-service';
import { ApiUrl } from '@/enum/api-url.enum';
import { HttpService } from '../http-service/http-service';

jest.mock('../http-service/http-service');

describe('ActionService', () => {
  let actionService: ActionService;

  beforeEach(() => {
    actionService = new ActionService();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('calls HttpService.get with correct ApiUrl', async () => {
    const mockActions = [{ id: 'a1', name: 'Price Drop' }];
    (HttpService.prototype.get as jest.Mock).mockResolvedValue(mockActions);

    const result = await actionService.getAll();

    expect(HttpService.prototype.get).toHaveBeenCalledWith(ApiUrl.ACTIONS);
    expect(result).toEqual(mockActions);
  });

  it('calls HttpService.post with correct payload on create', async () => {
    const mockActionType = { id: 'at1', name: 'Inspection' };
    const mockAction = { id: 'log123', name: 'Inspection', note: 'Test note', dateLogged: '2024-01-01' };
    
    (HttpService.prototype.post as jest.Mock).mockResolvedValue(mockAction);

    const result = await actionService.create(mockActionType, 'Test note');

    expect(HttpService.prototype.post).toHaveBeenCalledWith(
      ApiUrl.ACTIONS,
      expect.objectContaining({
        name: 'Inspection',
        note: 'Test note'
      })
    );
    expect(result).toEqual(mockAction);
  });
});
