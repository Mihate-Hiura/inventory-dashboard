import { MakeService } from './make-service';
import { ApiUrl } from '@/enum/api-url.enum';
import { HttpService } from '../http-service/http-service';

jest.mock('../http-service/http-service');

describe('MakeService', () => {
  let makeService: MakeService;

  beforeEach(() => {
    makeService = new MakeService();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('calls HttpService.get with correct ApiUrl', async () => {
    const mockMakes = [{ id: 'm1', name: 'Toyota' }];
    (HttpService.prototype.get as jest.Mock).mockResolvedValue(mockMakes);

    const result = await makeService.getAll();

    expect(HttpService.prototype.get).toHaveBeenCalledWith(ApiUrl.MAKES);
    expect(result).toEqual(mockMakes);
  });
});
