import PropTypes from 'prop-types';
import '../global.css';


const Button = ({ texto, largura, onClick, dataTest=null}) => {
  return (
    <button 
        type='button'
        onClick={onClick}
        data-test={dataTest}
        style={{ width: largura }} 
        className="btn 
                  h-10 border 
                  border-cinza_c2 
                  bg-verde 
                  rounded 
                  text-black
                  text-sm 
                  shadow-xl 
                  hover:text-white 
                  hover:bg-verde_escuro 
                  duration-300" >
      {texto}
    </button>
  );
};

Button.propTypes = {
  texto: PropTypes.string.isRequired,
  largura: PropTypes.string.isRequired, // Pode ser em px, %, rem, etc.
};

export default Button;
