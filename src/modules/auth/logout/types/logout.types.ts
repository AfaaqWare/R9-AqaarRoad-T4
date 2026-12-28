/** Request payload matching POST /api/Auth/logout. */
export interface LogoutRequestDto {
  refreshToken: string;
}
