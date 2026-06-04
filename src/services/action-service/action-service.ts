import { Action, ActionType } from "@/constants";
import { HttpService } from "../http-service/http-service";
import { ApiUrl } from "@/enum/api-url.enum";

export class ActionService extends HttpService {
  async getAll(): Promise<Action[]> {
    return this.get<Action[]>(`${ApiUrl.ACTIONS}`);
  }

  async create(actionType: ActionType, note: string): Promise<Action> {
    const newAction = {
      id: "log" + Date.now(),
      name: actionType.name,
      note,
      dateLogged: new Date().toISOString(),
    };
    return this.post<Action, Action>(`${ApiUrl.ACTIONS}`, newAction as Action);
  }
}

export const actionService = new ActionService();
