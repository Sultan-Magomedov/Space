export type LaunchType = {
  links?: { mission_patch_small?: string; mission_patch?: string };
  rocket?: { rocket_name?: string };
  flight_number: number;
  mission_name: string;
  details: string;
};
export type LaunchesAction =
  | { type: "SELECT_CARD"; payload: LaunchType }
  | { type: "OPEN_MODAL" }
  | { type: "CLOSE_MODAL" };

export type LaunchesState ={
  selectedCard: LaunchType | null;
  isOpen: boolean;
}