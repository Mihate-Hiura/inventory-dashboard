export interface ActionType {
  id: string;
  name: string;
}

export interface Action {
  id: string;
  name: string;
  note?: string;
  dateLogged: string;
}
