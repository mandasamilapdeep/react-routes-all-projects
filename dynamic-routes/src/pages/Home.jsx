import { Link } from "react-router";
const Home = () => {
  return (
    <div>
      <h1>Home Page</h1>
      <p>Select User to view their profile</p>
      <ul>
        <li>
            <Link to="/user/1">User 1</Link>
        </li>
        <li>
            <Link to="/user/2">User 2</Link>   
        </li>
        <li>
            <Link to="/user/3">User 3</Link>   
        </li>
      </ul>
    </div>
  );
};

export default Home;