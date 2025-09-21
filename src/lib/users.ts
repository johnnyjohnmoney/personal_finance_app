// Simple in-memory user store for demo purposes
// In production, you'd use a real database
export const users: Array<{
  id: string;
  email: string;
  password: string;
  name: string;
}> = [];
