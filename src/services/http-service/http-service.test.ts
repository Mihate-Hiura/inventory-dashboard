import axios from 'axios';
import { HttpService } from './http-service';

jest.mock('axios');

describe('HttpService', () => {
  let mockAxiosInstance: any;

  beforeEach(() => {
    mockAxiosInstance = {
      get: jest.fn(),
      post: jest.fn(),
      patch: jest.fn(),
    };
    (axios.create as jest.Mock).mockReturnValue(mockAxiosInstance);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('initializes with default baseURL if not provided', () => {
    new HttpService();
    expect(axios.create).toHaveBeenCalledWith(
      expect.objectContaining({
        baseURL: 'http://localhost:3001',
      })
    );
  });

  it('initializes with passed baseURL', () => {
    new HttpService('http://custom-url');
    expect(axios.create).toHaveBeenCalledWith(
      expect.objectContaining({
        baseURL: 'http://custom-url',
      })
    );
  });

  it('performs GET request correctly', async () => {
    const service = new HttpService();
    mockAxiosInstance.get.mockResolvedValue({ data: { success: true } });

    const result = await service.get('/test-endpoint');
    
    expect(mockAxiosInstance.get).toHaveBeenCalledWith('/test-endpoint', undefined);
    expect(result).toEqual({ success: true });
  });

  it('performs POST request correctly', async () => {
    const service = new HttpService();
    mockAxiosInstance.post.mockResolvedValue({ data: { id: 1 } });

    const result = await service.post('/test-endpoint', { name: 'test' });
    
    expect(mockAxiosInstance.post).toHaveBeenCalledWith('/test-endpoint', { name: 'test' }, undefined);
    expect(result).toEqual({ id: 1 });
  });

  it('performs PATCH request correctly', async () => {
    const service = new HttpService();
    mockAxiosInstance.patch.mockResolvedValue({ data: { updated: true } });

    const result = await service.patch('/test-endpoint', { status: 'done' });
    
    expect(mockAxiosInstance.patch).toHaveBeenCalledWith('/test-endpoint', { status: 'done' }, undefined);
    expect(result).toEqual({ updated: true });
  });
});
