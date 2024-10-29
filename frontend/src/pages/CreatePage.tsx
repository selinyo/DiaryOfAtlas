import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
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
  SelectChangeEvent,
} from '@mui/material';
import React from 'react';
import { ADD_DIARY, GET_COUNTRIES } from '../api/apolloQueries';
import { useMutation, useQuery } from '@apollo/client';
import { Diary, Country } from '../models/newApiSchema';

function CreatePage() {
  const [err, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedCountryName, setSelectedCountryName] = useState<string>('');
  const [selectedDiaryData, setSelectedCountryData] = useState<Diary | null>(null);


  const navigate = useNavigate();

  const [title, setTitle] = useState<string>();
  const [continent, setContinent] = useState<string>();
  const [country, setCountry] = useState<string>();
  const [username, setUsername] = useState<string>();
  const [img, setImg] = useState<string>();
  const [description, setDescription] = useState<string>();

  const [addDiary] = useMutation(ADD_DIARY);

  const { loading, error, data } = useQuery(GET_COUNTRIES);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>Error: {error.message}</p>;

  const ITEM_HEIGHT = 48;
  const ITEM_PADDING_TOP = 8;
  const MenuProps = {
    PaperProps: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  };

  const handleChange = (event: SelectChangeEvent<string>) => {
    const selectedName = event.target.value;
    setSelectedCountryName(selectedName);
    const selectedCountry = data.getCountries.find((country: { Country: string; }) => country.Country === selectedName) || null;
    setSelectedCountryData(selectedCountry);
  };

  const handleCreateDiary = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title) {
      setError('All fields are required!');
      return;
    }

    try {
      await addDiary({
        variables: {
          title,
          continent,
          country,
          username,
          img,
          description,
        },
      });
      console.log('Diary added:', data.addDiary);
      await new Promise((resolve) => setTimeout(resolve, 300));
      setOpenDialog(true);
    } catch (error) {
      setError('Failed to make a Diary Card');
    }
  };

  const handleCloseDialog = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setOpenDialog(false);

    navigate('/ExplorePage');
  };
  return (
    <>
      <Box
        component="form"
        onSubmit={handleCreateDiary}
        sx={{ textAlign: 'center', padding: 10, bgcolor: 'background.default', color: 'text.primary', height: '100vh' }}
      >
        <h2 color="text.primary">Make a new Diary | NOTE: This is an example without functionality!</h2>
        <TextField
          label="Title"
          variant="outlined"
          name="Title"
          type="text"
          fullWidth
          sx={{ marginBottom: 2 }}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <TextField
          label="Img-url"
          variant="outlined"
          name="Img-url"
          fullWidth
          sx={{ marginBottom: 2 }}
          onChange={(e) => {
            setImg(e.target.value);
          }}
        />
        <FormControl sx={{ m: 1, width: 300, marginBottom: 2 }} >
          <InputLabel id="Countries">Choose a country</InputLabel>
          <Select
          label="Countries"
          name="Countries"
          value={selectedCountryName}
          onChange={handleChange}
          input={<OutlinedInput label="Name" />}
          MenuProps={MenuProps}
        >
          {data.getCountries.map((Country: any) => (
            <MenuItem key={Country._id} value={Country.Country}>
              {Country.Country}
            </MenuItem>
          ))}
        </Select>
        </FormControl>
        <TextField
          label="Description"
          type="text"
          variant="outlined"
          name="Description"
          multiline
          fullWidth
          sx={{ marginBottom: 2 }}
          onChange={(e) => {
            setDescription(e.target.value);
          }}
        />
        <Button
          type="submit"
          sx={{ bgcolor: 'primary.dark', color: 'text.primary', '&:hover': { color: 'secondary.light' } }}
        >
          Create diary
        </Button>
        {err && <p style={{ color: 'red' }}>{err}</p>}
      </Box>
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Success</DialogTitle>
        <DialogContent>
          <DialogContentText>Diary created successfully!</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button color="primary" onClick={() => navigate('/ExplorePage')}>
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
export default CreatePage;
