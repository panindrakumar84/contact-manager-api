export interface Contact {
  id: number;
  userId: number;
  name: string;
  email: string;
  phone: string;
  created_at: string;
  updated_at: string;
}

export interface GetContactOptions {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: "id" | "name" | "email" | "created_at";
  order?: "asc" | "desc";
}
