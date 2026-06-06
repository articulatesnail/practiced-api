import { ActivityCategory } from "../types/enums";
import { Entry } from "./entry.model";

export interface Activity {
  id: number;
  userId: number;
  name: string;
  dateCreated: number;
  category: ActivityCategory;
  entries: Entry[];
}