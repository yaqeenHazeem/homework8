import UserCard from "./UserCard";

const UserList = ({ users }) => {
  return (
    <div className="cards-container">
      {users.map((user) => (
        <UserCard
          key={user.id}
          name={user.name}
          email={user.email}
        />
      ))}
    </div>
  );
};

export default UserList;
