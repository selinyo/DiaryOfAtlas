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

/**
 * Component that provides the interface for creating a new diary entry.
 * It includes a form to input title, image URL, description, and country selection.
 * After successful creation, it navigates to the Explore Page.
 */
function CreatePageContents() {
  const [error, setError] = useState<string>('');
  const [openDialog, setOpenDialog] = useState<boolean>(false);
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

  /**
   * Handles changes in the country selection dropdown.
   * Extracts the selected country's name and its continent.
   * @param {SelectChangeEvent<string>} event - Event object containing the selected value.
   */
  const handleChange = (event: SelectChangeEvent<string>) => {
    const selectedCountry = JSON.parse(event.target.value);
    const { Country, Continent } = selectedCountry;
    setSelectedCountry(Country);
    setSelectedContinent(Continent);
  };

  /**
   * Updates form data state based on user input.
   * @param {React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>} e - Input event.
   */
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  /**
   * Navigates to the Explore Page and resets the offset for diary entries.
   */
  const handleNavigate = () => {
    setOffset(0);
    navigate('/ExplorePage', { state: { refresh: Date.now() } });
  };

  /**
   * Handles the form submission for creating a new diary entry.
   * Validates the form fields and sends a mutation request to the server.
   * Opens a dialog upon successful creation.
   * @param {React.FormEvent<HTMLFormElement>} e - Form submission event.
   */
  const handleCreateDiary = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.title || !formData.img || !formData.description)
      return setError('All fields are required!');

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

  /**
   * Closes the success dialog and navigates to the Explore Page.
   */
  const handleCloseDialog = () => {
    setOpenDialog(false);
    handleNavigate();
  };

  return (
    <>
      <Box
        autoFocus
        aria-label="Input Form"
        component="form"
        onSubmit={handleCreateDiary}
        sx={{
          border: 'solid 5px',
          borderColor: 'secondary.light',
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
          aria-label="Title Inputfield"
          label="Title"
          name="title"
          fullWidth
          sx={{ mb: 4, color: 'primary.contrastText', bgcolor: 'primary.light' }}
          onChange={handleInputChange}
          slotProps={{
            input: {
              inputProps: {
                maxLength: 25,
              },
            },
          }}
        />
        <TextField
          aria-label="Image URL Inputfield"
          label="Img-url"
          name="img"
          type="url"
          fullWidth
          sx={{ mb: 2, bgcolor: 'primary.light' }}
          onChange={handleInputChange}
        />
        <FormControl aria-label="Choose a country from list" sx={{ mb: 2 }}>
          <InputLabel>Choose a country</InputLabel>
          <Select
            defaultValue=""
            sx={{ mb: 2, minWidth: '200px', width: '20vw', bgcolor: 'primary.light' }}
            onChange={handleChange}
            input={<OutlinedInput />}
          >
            {data?.getCountries.map((Country: Country) => (
              <MenuItem
                autoFocus
                aria-label={`${Country.Country},${Country.Continent}`}
                key={Country.Country}
                value={JSON.stringify({ Country: Country.Country, Continent: Country.Continent })}
              >
                {Country.Country}, {Country.Continent}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          aria-label="Descriptions Input Box"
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
        <DialogTitle aria-label="Diary was successfully created">Success</DialogTitle>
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
