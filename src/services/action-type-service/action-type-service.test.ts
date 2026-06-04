import { ActionTypeService } from './action-type-service';
import { ApiUrl } from '@/enum/api-url.enum';
import { HttpService } from '../http-service/http-service';

jest.mock('../http-service/http-service');

describe('ActionTypeService', () => {
  let actionTypeService: ActionTypeService;

  beforeEach(() => {
    actionTypeService = new ActionTypeService();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('calls HttpService.get with correct ApiUrl', async () => {
    const mockTypes = [{ id: 'at1', name: 'Internal' }];
    (HttpService.prototype.get as jest.Mock).mockResolvedValue(mockTypes);

    const result = await actionTypeService.getAll();

    expect(HttpService.prototype.get).toHaveBeenCalledWith(ApiUrl.ACTION_TYPES);
    expect(result).toEqual(mockTypes);
  });
});
