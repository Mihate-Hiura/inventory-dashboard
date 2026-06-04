export interface Vehicle {
  id: string;
  modelId: string;
  year: number;
  vin: string;
  price: number;
  daysInInventory: number;
  color: string;
  actionId?: string;
}

export interface DisplayVehicle extends Vehicle {
  make: string;
  model: string;
  actionName?: string;
  actionNote?: string;
  actionDateLogged?: string;
}