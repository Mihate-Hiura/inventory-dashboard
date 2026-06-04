import axios, { AxiosInstance, AxiosRequestConfig } from "axios";

export class HttpService {
  protected instance: AxiosInstance;

  constructor(baseURL?: string) {
    const resolvedBaseURL = this.resolveBaseUrl(baseURL);
    this.instance = axios.create({
      baseURL: resolvedBaseURL,
      timeout: 5000,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  private resolveBaseUrl(passedURL?: string): string {
    if (passedURL) {
      return passedURL;
    }
    return process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
  }

  async get<Res>(url: string, request?: AxiosRequestConfig): Promise<Res> {
    const response = await this.instance.get<Res>(url, request);
    return response.data;
  }

  async post<Res, Req = undefined>(
    url: string,
    data?: Req,
    request?: AxiosRequestConfig,
  ): Promise<Res> {
    const response = await this.instance.post<Res>(url, data, request);
    return response.data;
  }

  async patch<Res, Req = undefined>(
    url: string,
    data?: Req,
    request?: AxiosRequestConfig,
  ): Promise<Res> {
    const response = await this.instance.patch<Res>(url, data, request);
    return response.data;
  }
}
