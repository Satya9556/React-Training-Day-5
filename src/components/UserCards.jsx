import { use } from "react";

function UserCards({ usersPromise }) {
  const users = use(usersPromise);

  return (
    <div className="gallery-container">
      {users.map((user) => (
        <div key={user.id} className="user-card">
            <div className="avatar-circle">
            <img 
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`} 
              alt="avatar" 
            />
            </div>
            <h3>Name: {user.name}</h3>
            <p><strong>Job Title:</strong> {user.company.bs}</p>
            <p><strong>Department:</strong> {user.company.bs}</p>
            <p><strong>Office Phone:</strong> {user.phone}</p>
            <p><strong>Mobile:</strong> {user.phone}</p>
            <p><strong>Email:</strong> {user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default UserCards;