import { Make } from "@/constants";
import { HttpService } from "../http-service/http-service";
import { ApiUrl } from "@/enum/api-url.enum";

export class MakeService extends HttpService {
  async getAll(): Promise<Make[]> {
    return this.get<Make[]>(ApiUrl.MAKES);
  }
}

export const makeService = new MakeService();
