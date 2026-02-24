import type { UserProfileCardProps } from "../../types";

export function UserProfileCard({
  user,
  showEmail,
  showRole,
  onEdit, 
  children,
}: UserProfileCardProps) {
  

  return (
    <div>
      <h1>{user.name}</h1>
      {showEmail && <p>{user.email}</p>}
      {showRole && <p>{user.role}</p>}
      <p>{children}</p>
      {onEdit && <button onClick={() => onEdit(user.id)}>Edit Profile</button>}
    </div>
  );
}
