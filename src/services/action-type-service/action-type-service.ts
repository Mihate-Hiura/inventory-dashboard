import { ActionType } from "@/constants";
import { HttpService } from "../http-service/http-service";
import { ApiUrl } from "@/enum/api-url.enum";

export class ActionTypeService extends HttpService {
  async getAll(): Promise<ActionType[]> {
    return this.get<ActionType[]>(ApiUrl.ACTION_TYPES);
  }
}

export const actionTypeService = new ActionTypeService();
