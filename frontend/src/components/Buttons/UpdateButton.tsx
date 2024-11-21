import EditIcon from '@mui/icons-material/Edit';
import { IconButton } from '@mui/material';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import React, { useState } from 'react';
import { UPDATE_DIARY } from '../../api/apolloQueries';
import { useMutation } from '@apollo/client';
import { useFilterStore } from '../../store/DiariesChangeStore';

export function UpdateButton({ diaryId }: {diaryId: string}) {
  const { setOffset } = useFilterStore();
  const [formData, setFormData] = useState({
    title: '',
    img: '',
    description: '',
  });
  const [open, setOpen] = useState(false);

  
  // When saving the edit, a GraphQL mutation will change the specific diaries' details.
  const [updateDiary] = useMutation(UPDATE_DIARY, {
    onCompleted: () => {
      setOffset(0);
      handleClose();
    },
    onError: (error: unknown ) => {
      console.error("Error updating diary:", error);
    },
  });

  // Opens a MaterialUI Dialog with the text fields to be edited.
  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  // Handles the field inputs and passes it to a Form.
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      await updateDiary({
        variables: {
          id: JSON.parse(diaryId.toString()),  
          title: formData.title,
          img: formData.img, 
          description: formData.description,
        },
      });
    } catch (error) {
      console.error("Failed to update diary:", error);
    }
  };
  return (
    <React.Fragment>
      <IconButton aria-label="edit diary" color="inherit" onClick={handleClickOpen}>
        <EditIcon />
      </IconButton>
      <Dialog
        open={open}
        onClose={handleClose}
        PaperProps={{
          component: 'form',
          onSubmit: (event: React.FormEvent<HTMLFormElement>) => {
            handleSubmit(event);
            handleClose();
          },
        }}
      >
        <DialogTitle>Edit diary: </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ mb: 2 }}>Choose what you want to change and change accordingly:</DialogContentText>
          <TextField label="Title" name="title" fullWidth sx={{ mb: 2 }} onChange={handleInputChange}/>
          <TextField label="Img-url" name="img" type="url" fullWidth sx={{ mb: 2 }} onChange={handleInputChange} />
          <TextField
            label="Description"
            name="description"
            multiline
            fullWidth
            sx={{ mb: 2 }}
            onChange={handleInputChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit">Make change</Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
