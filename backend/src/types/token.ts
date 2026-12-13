import type { RowDataPacket } from "mysql2";

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export interface RefreshToken extends RowDataPacket {
  id: number;
  user_id: number;
  token: string;
  expires_at: Date;
}
