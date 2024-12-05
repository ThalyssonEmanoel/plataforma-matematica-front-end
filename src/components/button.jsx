import PropTypes from 'prop-types';

const Button = ({ title, width }) => {
  return (
    <button style={{ width: width }} className="btn">
      {title}
    </button>
  );
};

Button.propTypes = {
  title: PropTypes.string.isRequired,
  width: PropTypes.string.isRequired, // Pode ser em px, %, rem, etc.
};

export default Button;
