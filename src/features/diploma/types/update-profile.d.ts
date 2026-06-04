import { User } from '@/features/auth/types/user';
import { USER_ROLES } from './../../auth/constants/user.constant';
export type UpdateProfileFields={
  firstName: string,
  lastName: string,
//   profilePhoto?: "string",
  phone: string;
}
export type UpdateResponse={
    user:User;
}

export type UseUpdateProfileProps={
  setLastNameError:(lastNameError:string)=>void;
  setFirstNameError:(firstNameError:string)=>void;
  setPhoneError:(phoneError:string)=>void;
  setGlobalError:(globalError:string)=>void;
}
// {
//   user: {
//     id: string;
//     username: string;
//     email: string;
//     phone: string;
//     firstName: string;
//     lastName: string;
//     profilePhoto: string;
//     emailVerified: boolean;
//     phoneVerified: boolean;
//     role: USER_ROLES;
//     createdAt: string;
//     updatedAt: string;
//   }
// }