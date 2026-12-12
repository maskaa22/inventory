import type { RowDataPacket } from "mysql2";

export interface UserBase {
  name: string;
  email: string;
}

export interface RegisterUser extends UserBase {
  password: string;
}

export interface UserId extends RowDataPacket {
  id: number;
}
export interface User extends UserBase, RowDataPacket {
  id: number;
  password_hash: string;
  role: string;
  created_at: Date;
}
