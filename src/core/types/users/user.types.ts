export type UserPublicProfile = {
  id: string;
  role: string;
  profilePicture: string;
  name: string;
};
export interface IUserPublicProfile {
  user: UserPublicProfile;
}
