import EditIcon from '@mui/icons-material/Edit';
import { IconButton } from '@mui/material';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { useState } from 'react';
import { UPDATE_DIARY } from '../../api/apolloQueries';
import { useMutation } from '@apollo/client';
import { useFilterStore } from '../../store/DiariesChangeStore';

/**
 * UpdateButton Component
 *
 * A functional component that renders a button to update the contents of a diary object.
 * It renders an edit button that, when clicked, opens a dialog with a form for editing the diary's title, image URL, and description.
 * The updated information is submitted through a GraphQL mutation.
 * The pagination offset is reset to reload diaries after an update.
 *
 * @component
 * @param {String} props.diaryId - The ID of the diary object to be edited.
 * @returns {JSX.Element} A MaterialUI button with an edit icon and a MaterialUI dialog for updating the diary.
 */

export function UpdateButton({
  diaryId,
  title,
  img,
  description,
}: {
  diaryId: string;
  title: string;
  img: string;
  description: string;
}) {
  // State management for the form input.
  const [formData, setFormData] = useState({
    title: title,
    img: img,
    description: description,
  });
  // State management when the dialog should open.
  const [open, setOpen] = useState(false);

  // When saving the edit, the GraphQL mutation UPDATE_DIARY will change the specific diaries' details.
  const [updatesDiary] = useMutation(UPDATE_DIARY, {
    onCompleted: (data) => {
      const updatedDiary = data.updateDiary.returning;
      const { diaries } = useFilterStore.getState();

      const updatedDiaries = diaries.map((diary) =>
        diary._id === updatedDiary._id ? { ...diary, ...updatedDiary } : diary,
      );

      console.log('Updated Diaries Array:', updatedDiaries);

      useFilterStore.getState().setDiaries(updatedDiaries);

      handleClose();
    },
    onError: (error: unknown) => {
      console.error('Error updating diary:', error);
    },
  });

  // Opens a MaterialUI Dialog with the text fields to be edited.
  const handleClickOpen = () => {
    setOpen(true);
  };

  // Closes the dialog
  const handleClose = () => {
    setOpen(false);
  };

  // Handles the field inputs and passes it to a Form. Updates the form state.
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleDialogClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
  };

  // Submits the form data via the GraphQL mutation.
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.stopPropagation();
    try {
      await updatesDiary({
        variables: {
          id: JSON.parse(diaryId.toString()),
          title: formData.title,
          img: formData.img,
          description: formData.description,
        },
      });
    } catch (error) {
      console.error('Failed to update diary:', error);
    }
  };
  return (
    <>
      <IconButton
        aria-label="edit diary"
        color="inherit"
        onKeyDown={(e) => {
          e.stopPropagation();
          if (e.key === 'Enter') {
            handleClickOpen();
          }
        }}
        onClick={(e) => {
          e.stopPropagation();
          handleClickOpen();
        }}
      >
        <EditIcon />
      </IconButton>
      <Dialog
        open={open}
        onClose={handleClose}
        onKeyDown={(e) => {
          e.stopPropagation();
        }}
        onClick={handleDialogClick}
        PaperProps={{
          component: 'form',
          onSubmit: (event: React.FormEvent<HTMLFormElement>) => {
            event.stopPropagation();
            handleSubmit(event);
            handleClose();
          },
        }}
        aria-label={'Edit the diary title, image address, or description.'}
      >
        <DialogTitle>Edit diary </DialogTitle>
        <DialogContent sx={{ color: 'inherit' }}>
          <DialogContentText sx={{ mb: 2 }}>Choose what you want to change and change accordingly:</DialogContentText>
          <TextField
            label="Title"
            name="title"
            fullWidth
            sx={{ mb: 2 }}
            onChange={handleInputChange}
            value={formData.title}
            aria-label={'Diary title'}
            slotProps={{
              input: {
                inputProps: {
                  maxLength: 25,
                },
              },
            }}
          />
          <TextField
            label="Img-url"
            name="img"
            type="url"
            fullWidth
            sx={{ mb: 2 }}
            onChange={handleInputChange}
            value={formData.img}
            aria-label={'Diary image address'}
          />
          <TextField
            label="Description"
            name="description"
            multiline
            fullWidth
            sx={{ mb: 2 }}
            onChange={handleInputChange}
            value={formData.description}
            aria-label={'Diary description'}
          />
        </DialogContent>
        <DialogActions>
          <Button sx={{ color: 'primary.contrastText' }} onClick={handleClose} aria-label={'Cancel editing'}>
            Cancel
          </Button>
          <Button sx={{ color: 'primary.contrastText' }} type="submit" aria-label={'Save changes made to the diary'}>
            Save changes
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
