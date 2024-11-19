import { useEffect, useState } from 'react';
import Comment from './Comment';
import { ADD_COMMENT, GET_COMMENTS} from '../api/apolloQueries';
import { useMutation, useQuery } from '@apollo/client';
import { CommentProps, CommentSectionProps } from '../models/ApiSchema';
import { Button, Container, TextField } from '@mui/material';

const CommentSection = ({diaryID}: CommentSectionProps) => {

    const [newComment, setNewComment] = useState('');
    const [comments, setComments] = useState<CommentProps[]>([]);
    const [addComment] = useMutation(ADD_COMMENT);
   // const [editComment] = useMutation(EDIT_COMMENT);
    //const [deleteComment] = useMutation(DELETE_COMMENT);
    const {data, loading, error, refetch} = useQuery(GET_COMMENTS, {
        variables: {diaryID}
    });



    /*
    const handleDelete = async (_id: string) => {
        try {
            await deleteComment({variables: {diaryID, _id}});
            refetch();
        } catch (error) {
            alert('An error occured' + error);
        }
    }*/

        // Adds a new comment to the database under the specific diaries' "comments"-field.
    const handleAddComment = async (userName: String, text: String) => {
        try {
            await addComment({variables: {diaryID, userName, text}});
            refetch();
            setNewComment('');
        } catch (error) {
            alert("Couldn't add comment! " + error);
        }
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const user: string = "Anonymous";
        if (newComment) {
            handleAddComment(user, newComment);
        }
    }

    // Triggers a rerender each time data changes (whenever a comment is added/deleted/edited)
    useEffect(() => {
        if (data && data.getComments){
            setComments((data.getComments));
        }
        
    }, [data]);

    if(loading || error) return
    return (
        <>
        <Container key={"CommentSectionContainer"} aria-label="Comment section" sx={{
            padding:10,
            margin:"auto",
            width:"100",
            maxWidth:"120%",
            minWidth:"200px",
            color: 'primary.contrastText',
        }}>
            <form onSubmit={handleSubmit}>
                <TextField 
                label="Write a comment"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write something..."
                fullWidth
                variant="outlined"
                />
                <Button type="submit" sx={{

                    backgroundColor: 'primary.main',
                    '&:hover': {
                        backgroundColor: 'primary.dark',
                        color: 'secondary.light'
                    },
                    '&:active': {
                        backgroundColor: 'primary.dark',
                        color: 'secondary.light'
                    },
                    my:2,
                    mx: 2, display: 'block',
                    borderRadius: 8, fontWeight:600, color: 'inherit'}}>Add comment</Button>
            </form>
            
            
            {Object.values(comments).reverse().map((comment: CommentProps) =>
                <Comment key={comment._id.toString()}userName={comment.userName} _id={comment._id} updatedAt={comment.updatedAt}
                text={comment.text} onUpdate={undefined} onDelete={undefined}
                         createdAt={comment.createdAt}/>
            )}
            
        </Container>
        </>
    );
}

export default CommentSection