// components/UserProfile.js
import { useSession } from "next-auth/react";

const UserProfile = () => {
  const { data: session } = useSession();

  if (!session) return <p>Please log in.</p>;

  return (
    <div>
      <p>Email: {session.user.email}</p>
      <p>Name: {session.user.name}</p>
      {/* You can display other information if needed */}
    </div>
  );
};

export default UserProfile;
