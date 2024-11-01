import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { CommentProps } from '../models/ApiSchema';

const Comment = ({userName, _id, text, updatedAt}: CommentProps) => {
    
    // const handleDelete = () => {
    //     onDelete(diaryID, _id);
    // };


    return (
        <>
        <figure>
            <h4>{userName}</h4>
            <p>{updatedAt}</p>
            <p>{text}</p>
            <IconButton>
                <EditIcon />
            </IconButton>
            <IconButton>
                <DeleteIcon />
            </IconButton>
        </figure>
        </>
    )
}
export default Comment;

