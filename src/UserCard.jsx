const UserCard = ({ name, email }) => {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Email: {email}</p>
    </div>
  );
};

export default UserCard;
