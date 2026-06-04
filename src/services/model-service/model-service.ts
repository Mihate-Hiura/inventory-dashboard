import { Model } from "@/constants";
import { HttpService } from "../http-service/http-service";
import { ApiUrl } from "@/enum/api-url.enum";

export class ModelService extends HttpService {
  async getAll(): Promise<Model[]> {
    return this.get<Model[]>(ApiUrl.MODELS);
  }
}

export const modelService = new ModelService();
