import PropTypes from "prop-types";

export function Users({ users }) {
  if (!users.length) return <p>No hay usuarios.</p>;

  return (
    <div>
      <h2>Lista de Usuarios</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <img
              src={user.photo}
              alt={user.name}
              style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "50%" }}
            />
            <div>
              <strong>{user.name}</strong> - {user.email} - {user.phone}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

Users.propTypes = {
  users: PropTypes.array.isRequired,
};