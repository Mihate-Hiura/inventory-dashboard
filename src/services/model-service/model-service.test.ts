import { ModelService } from './model-service';
import { ApiUrl } from '@/enum/api-url.enum';
import { HttpService } from '../http-service/http-service';

jest.mock('../http-service/http-service');

describe('ModelService', () => {
  let modelService: ModelService;

  beforeEach(() => {
    modelService = new ModelService();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('calls HttpService.get with correct ApiUrl', async () => {
    const mockModels = [{ id: 'm1', name: 'Camry', makeId: 'mk1' }];
    (HttpService.prototype.get as jest.Mock).mockResolvedValue(mockModels);

    const result = await modelService.getAll();

    expect(HttpService.prototype.get).toHaveBeenCalledWith(ApiUrl.MODELS);
    expect(result).toEqual(mockModels);
  });
});
