import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import PropTypes from 'prop-types';

const CustomCard = ({ titulo, description, img}) => {
  return (
    <Card sx={{ maxWidth: 400, ":hover": { boxShadow: 3 }, border: 1, borderColor: 'gray' }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={img}
          alt={titulo}
        />
        <CardContent sx={{ backgroundColor: 'grey.900' }}>
          <Typography gutterBottom variant="h5" component="div" sx={{ color: 'white' }}>
            {titulo}
          </Typography>
          <Typography variant="body2" sx={{ color: 'white', wordWrap: 'break-word', overflowWrap: 'break-word' }}>
            {description}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

CustomCard.propTypes = {
  titulo: PropTypes.string.isRequired,
  descricao: PropTypes.string.isRequired,
  img: PropTypes.string.isRequired,
  select: PropTypes.string.isRequired,
};

export default CustomCard;