import PropTypes from 'prop-types';
import '../index.css';


const Button = ({ texto, largura }) => {
  return (
    <button 
        type='button'
        style={{ width: largura }} 
        className="btn h-10 text-black border border-cinza_c2 bg-verde rounded text-sm shadow-xl" >
      {texto}
    </button>
  );
};

Button.propTypes = {
  texto: PropTypes.string.isRequired,
  largura: PropTypes.string.isRequired, // Pode ser em px, %, rem, etc.
};

export default Button;
