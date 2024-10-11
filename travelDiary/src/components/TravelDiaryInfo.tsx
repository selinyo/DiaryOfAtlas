import { Box, Typography } from '@mui/material';
import { Destination } from '../models/apischema';

interface TravelDiaryInfo {
  diary: Destination;
}

export default function TravelDiaryInfo({ diary }: TravelDiaryInfo) {
  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4">{diary.title}</Typography>
      <Typography variant="h6">{diary.author.name}</Typography>
      <Typography variant="body1">{diary.date}</Typography>
      <img src={diary.img} alt={diary.title} style={{ width: '60%', height: 'auto', border: "5px solid black" }} />
      <Typography variant="h6">{diary.description}</Typography>
    </Box>
  );
}
