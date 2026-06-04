import { ActionType } from "@/constants";
import { Vehicle } from "@/constants/vehicle.constants";
import { HttpService } from "../http-service/http-service";
import { actionService } from "../action-service/action-service";
import { ApiUrl } from "@/enum/api-url.enum";

export class VehicleService extends HttpService {
  async getAll(params?: { search?: string; makeId?: string; modelId?: string; age?: string }): Promise<Vehicle[]> {
    return this.get<Vehicle[]>(ApiUrl.VEHICLES, { params });
  }

  async logAction(vehicleId: string, actionType: ActionType, note: string): Promise<Vehicle | null> {
    try {
      const vehicle = await this.get<Vehicle>(`${ApiUrl.VEHICLES}/${vehicleId}`);
      
      const createdAction = await actionService.create(actionType, note);
      
      const updatedVehicle = {
        ...vehicle,
        actionId: createdAction.id
      };
      
      return await this.patch<Vehicle, Vehicle>(
        `${ApiUrl.VEHICLES}/${vehicleId}`,
        updatedVehicle
      );
    } catch (error) {
      return null;
    }
  }
}

export const vehicleService = new VehicleService();
