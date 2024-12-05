import PropTypes from 'prop-types';
import '../index.css';


const Submit = ({ texto, largura }) => {
  return (
    <button type="submit" 
            style={{ width: largura }} 
            className="flex items-center justify-center h-10 text-black border border-cinza_c2 bg-verde rounded text-sm shadow-xl text-center">
      {texto}
    </button>
  );
};

Submit.propTypes = {
  texto: PropTypes.string.isRequired,
  largura: PropTypes.string.isRequired, // Pode ser em px, %, rem, etc.
};

export default Submit;
