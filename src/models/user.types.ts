export interface User {
  id: number;
  username: string;
  email: string;
  passwordHash: string;
  created_at: Date;
  updated_at: Date;
}
