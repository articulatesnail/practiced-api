export interface User {
  id: number;
  firstName: string;
  lastName: string;
  dateCreated: number;
  email: string;
  password: string;
  isAdmin: boolean;
}