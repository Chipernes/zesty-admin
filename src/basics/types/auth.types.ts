import { UserRole } from '../../generated/zesty.types.ts';

export type AuthUserStateType = {
  email: string;
  login: string;
  role: UserRole;
};
