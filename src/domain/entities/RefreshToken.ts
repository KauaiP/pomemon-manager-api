export interface RefreshToken {
  id: string;
  trainerId: string;
  expiresAt: Date;
  revokedAt: Date | null;
}
