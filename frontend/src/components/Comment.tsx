/*
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
*/
import { CommentProps } from '../models/ApiSchema';
import { Container, Typography } from '@mui/material';

// @ts-ignore
const Comment = ({userName, _id, text, updatedAt}: CommentProps) => {
    
    // const handleDelete = () => {
    //     onDelete(diaryID, _id);
    // };



    return (
        <>
        <Container aria-label="comment" sx={{color:"primary.contrastText"}}>
            <h4>By: {userName}</h4>
            <Typography>
                {//@ts-ignore
                }Written {new Date(updatedAt).toLocaleString()}
            </Typography>
            <br/>
            <Typography>
                {text}
            </Typography>

        </Container>
        </>
    )
}
/*
           <IconButton>
               <EditIcon />
           </IconButton>
           <IconButton>
               <DeleteIcon />
           </IconButton>
           */
export default Comment;

