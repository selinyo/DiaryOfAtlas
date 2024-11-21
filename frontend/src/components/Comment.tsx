import { CommentProps } from '../models/ApiSchema';
import { Container, Typography } from '@mui/material';

/**
 * Comment Component
 * 
 * A React component that displays the parameters as MaterialUI Typographies.
 * 
 * @component
 * @param {CommentProps} props.userName, props._id, props.text, props.updatedAt - The necessary data for rendering the component.
 * @returns {JSX.Element} - A MaterialUI container with text, displaying the author of the comment, the content, and the date it was written.
 */

const Comment = ({userName, _id, text, updatedAt}: CommentProps) => {
    // Initializes the creation date, and assigns the value of "updatedAt" to it.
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
