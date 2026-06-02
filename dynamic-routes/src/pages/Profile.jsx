import { useParams } from "react-router";
const Profile = () => {
  const { id } = useParams();   
  return (
    <div>
      <h1>Profile Page</h1>
      <p>User Profile page</p>
      <p>Welcome to user ID: {id}</p>
    </div>
  );
};

export default Profile;