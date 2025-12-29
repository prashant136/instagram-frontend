// src/features/profile/ProfilePage.tsx
import { useParams } from "react-router-dom";

export function ProfilePage() {
  const { username } = useParams();

  return (
    <div>
      <h1 className="text-xl font-semibold">{username}'s Profile</h1>
    </div>
  );
}
