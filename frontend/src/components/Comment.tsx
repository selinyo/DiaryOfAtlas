import { CommentProps } from '../models/ApiSchema';
import { Container, Typography } from '@mui/material';
const Comment = ({userName, _id, text, updatedAt}: CommentProps) => {

  const createdAt = new Date(0);
  createdAt.setUTCMilliseconds(updatedAt as number)

  return (
    <Container key={_id.toString()} aria-label="comment" sx={{color:"primary.contrastText"}}>
            <h4>By: {userName}</h4>
            <Typography>
              Written at:  {createdAt.toDateString()}
            </Typography>
            <br/>
            <Typography>
                {text}
            </Typography>
    </Container>
    )
}

export default Comment;

/*
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
*/
/*
<IconButton>
   <EditIcon />
</IconButton>
<IconButton>
   <DeleteIcon />
</IconButton>
*/
