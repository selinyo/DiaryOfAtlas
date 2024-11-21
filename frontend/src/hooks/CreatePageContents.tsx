import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
  SelectChangeEvent,
} from '@mui/material';
import { ADD_DIARY, GET_COUNTRIES } from '../api/apolloQueries';
import { useMutation, useQuery } from '@apollo/client';
import { Country } from '../models/ApiSchema';
import { useFilterStore } from '../store/DiariesChangeStore';

function CreatePageContents() {
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<string>();
  const [selectedContinent, setSelectedContinent] = useState<string>();
  const { setOffset } = useFilterStore();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    username: 'Anonymous',
    img: '',
    description: '',
  });

  const { loading, error: queryError, data } = useQuery(GET_COUNTRIES);
  const [addDiary] = useMutation(ADD_DIARY);

  if (loading) return <p>Loading...</p>;
  if (queryError) return <p>Error: {queryError.message}</p>;

  // Selects the country and continent for the diary entry to be created
  const handleChange = (event: SelectChangeEvent<string>) => {
    const selectedCountry = JSON.parse(event.target.value);
    const { Country, Continent } = selectedCountry;
    setSelectedCountry(Country);
    setSelectedContinent(Continent);
  };

  // Handles the input from the text fields
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleNavigate = () => {
    setOffset(0);
    navigate('/ExplorePage', { state: { refresh: Date.now() } });
  };

  const handleCreateDiary = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.title || !formData.img || !formData.description) return setError('All fields are required!');

    //When the form is submitted, a MaterialUI Dialog will open with a message if successfully created.
    try {
      const response = await addDiary({
        variables: { ...formData, country: selectedCountry, continent: selectedContinent },
      });
      if (response.data) {
        setOpenDialog(true);
      } else {
        setError('Failed to create Diary Card');
      }
    } catch (error: unknown) {
      setError('Failed to create Diary Card' + error);
    }
  };

  //When closing the Dialog, the user will be redirected to the Explore Page.
  const handleCloseDialog = () => {
    setOpenDialog(false);
    handleNavigate();
  };

  return (
    <>
      <Box
        component="form"
        onSubmit={handleCreateDiary}
        sx={{
          width: '70vw',
          height: '100vh',
          margin: 'auto',
          borderRadius: '60px',
          justifyContent: 'center',
          textAlign: 'center',
          padding: 4,
          overflowY: 'scroll',
          marginTop: '5vh',
          bgcolor: 'secondary.dark',
          color: 'primary.contrastText',
        }}
      >
        <h2>Create a new Diary</h2>
        <TextField
          label="Title"
          name="title"
          fullWidth
          sx={{ mb: 4, color: 'primary.contrastText', bgcolor: 'primary.light' }}
          onChange={handleInputChange}
        />
        <TextField
          label="Img-url"
          name="img"
          type="url"
          fullWidth
          sx={{ mb: 2, bgcolor: 'primary.light' }}
          onChange={handleInputChange}
        />
        <FormControl sx={{ mb: 2 }}>
          <InputLabel>Choose a country</InputLabel>
          <Select
            defaultValue=""
            sx={{ mb: 2, minWidth: '200px', width: '20vw', bgcolor: 'primary.light' }}
            onChange={handleChange}
            input={<OutlinedInput />}
          >
            {data?.getCountries.map((Country: Country) => (
              <MenuItem
                key={Country.Country}
                value={JSON.stringify({ Country: Country.Country, Continent: Country.Continent })}
              >
                {Country.Country}, {Country.Continent}
              </MenuItem>
            ))}
          </Select>
          <InputLabel></InputLabel>
        </FormControl>
        <TextField
          label="Description"
          name="description"
          multiline
          fullWidth
          sx={{ mb: 2, bgcolor: 'primary.light', color: 'inherit' }}
          onChange={handleInputChange}
        />
        <Button type="submit" sx={{ bgcolor: 'primary.dark', color: 'inherit' }}>
          Create diary
        </Button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </Box>
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Success</DialogTitle>
        <DialogContent>
          <DialogContentText>Diary created successfully!</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleNavigate}>OK</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default CreatePageContents;
