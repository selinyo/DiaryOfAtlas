import { useState } from 'react';
import { CommentProps } from '../models/apischema'

const Comment: React.FC<CommentProps> = ({ onAddComment }) => {
    const [input, setInput] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

    }

    return (
        <>
        </>
    )
}
export default Comment;

