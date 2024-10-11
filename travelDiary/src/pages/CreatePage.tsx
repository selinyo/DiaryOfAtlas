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
import './form.css';
import React from 'react';
import Countries from '../data/data.json';

function CreatePage() {
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const navigate = useNavigate();
  const [countryName, setCountryName] = useState<string[]>([]);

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

  const handleChange = (event: SelectChangeEvent<typeof countryName>) => {
    const {
      target: { value },
    } = event;
    setCountryName(typeof value === 'string' ? value.split(',') : value);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    navigate('/ExplorePage');
  };

  const handleCreateDiary = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const username = formData.get('Title') as string;
    const email = formData.get('Img-url') as string;
    const password = formData.get('CountryName') as string;
    const description = formData.get('Description') as string;
    const countries = formData.get('Countries') as string;

    if (!username || !password || !email || !description || !countries) {
      setError('All fields are required!');
      return;
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 300));
      setOpenDialog(true);
    } catch (error) {
      setError('Failed to make a Diary Card');
    }
  };

    return (
      <main>

        <Box component="form" onSubmit={handleCreateDiary} sx={{ textAlign: 'center', padding: 10 }}>
          <h2>Make a new Diary | NOTE: This is an example without functionality!</h2>
          <TextField label="Title" variant="outlined" name="Title" type="text" fullWidth sx={{ marginBottom: 2 }} />
          <TextField label="Img-url" variant="outlined" name="Img-url" fullWidth sx={{ marginBottom: 2 }} />
          <FormControl sx={{ m: 1, width: 300, marginBottom: 2 }}>
            <InputLabel id="demo-multiple-name-label">Choose a country</InputLabel>
            <Select
              label="Conutries"
              name="Countries"
              multiple
              value={countryName}
              onChange={handleChange}
              input={<OutlinedInput label="Name" />}
              MenuProps={MenuProps}
            >
              {Countries.continents.flatMap((continent) =>
                continent.countries.map((country) => (
                  <MenuItem
                    key={country.code} 
                    value={country.name}
                  >
                    {country.name}
                  </MenuItem>
                )),
              )}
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
          />
          <Button fullWidth type="submit">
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
            <Button onClick={handleCloseDialog} color="primary">
              OK
            </Button>
          </DialogActions>
        </Dialog>
      </main>
    );
  };
export default CreatePage;
