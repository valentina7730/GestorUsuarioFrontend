import PropTypes from 'prop-types';

export const User = ({ user = {} }) => {
  return (
    <>
      <div key={user.id} className="product-card">
        <img src={user.image} alt={user.name} className="product-image" />
        <h3 className="product-name">{user.name}</h3>
        <p className="product-price">${user.phone}</p>
        <span className="product-id">ID: {user.id}</span>
      </div>
    </>
  );
};

User.propTypes = {
  product: PropTypes.object.isRequired,
};

User.defaultProps = {
  user: {},
};
