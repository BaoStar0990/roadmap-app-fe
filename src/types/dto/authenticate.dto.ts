import type { JwtPayload } from "jwt-decode";

export type LoginResponse = {
  accessToken: string;
  expiresIn: number;
};

export interface KeycloakToken extends JwtPayload {
  realm_access?: {
    roles: string[];
  };
}
