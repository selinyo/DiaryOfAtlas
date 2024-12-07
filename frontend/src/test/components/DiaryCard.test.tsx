import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { ObjectId } from 'bson';
import { Diary } from '../../models/ApiSchema.ts';
import { GET_DIARIES_BY_ID } from '../../api/apolloQueries.ts';
import { describe, expect } from 'vitest';
import { MockedProvider } from '@apollo/client/testing';
import DiaryCard from '../../components/DiaryCard.tsx';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import TravelDiaryInfo from '../../components/TravelDiaryInfo.tsx';
import { userEvent } from '@testing-library/user-event';

const mockID = new ObjectId('6723792e737ce3a606ea3c94');
const mockDiary: Diary = {
  id: 0,
  _id: mockID,
  title: 'Djibouti',
  continent: 'Africa',
  country: 'Djibouti',
  username: 'Anonymous',
  img: 'https://64.media.tumblr.com/b2ac7ef3fa6472e33d412d57a3412756/8d3e8e9865e42394-31/s1280x1920/a3fa265f6a1e5de2fde7a8500bc4575a7f139f99.png',
  description:
    'Lorem ipsum dolor sit amet. Nam nemo nihil quo placeat repellendus hic nemo voluptate. Ex explicabo iusto qui rerum autem quo quis sint non repellendus aperiam aut praesentium culpa hic adipisci sint quo quidem saepe. A explicabo voluptatem non neque facere est voluptas corporis et inventore tenetur et totam temporibus rem sunt inventore. </p><p>Ut provident sint ut pariatur consequatur aut nobis quaerat. Aut eligendi odit aut suscipit quisquam cum possimus sunt? Vel reprehenderit autem id aliquam quaerat eos omnis galisum et consectetur rerum sed architecto earum qui quae sunt! Qui provident perspiciatis aut modi doloribus eos dolore magni. </p><p>Qui voluptates deserunt et doloremque neque quo iusto commodi ut molestiae eligendi et suscipit omnis aut cumque iusto et nesciunt tempore. Id saepe autem ut corrupti quas ut dolorem officia est quidem repudiandae et illo quia et nesciunt eveniet vel dolores amet.dsadasdasd',
  createdAt: new Date('Thu Oct 31 2024 13:33:50 GMT+0100 (Central European Standard Time)').toDateString(),
  updatedAt: new Date('Sun Nov 03 2024 13:16:17 GMT+0100 (Central European Standard Time)').toDateString(),
  likes: 0,
};

const mocks = [
  {
    request: {
      query: GET_DIARIES_BY_ID,
      variables: {
        diaryId: [mockID],
      },
    },
    result: {
      data: {
        getDiariesById: [
          {
            _id: '6723792e737ce3a606ea3c94',
            title: 'Djibouti',
            continent: 'Africa',
            country: 'Djibouti',
            username: 'Anonymous',
            img: 'https://64.media.tumblr.com/b2ac7ef3fa6472e33d412d57a3412756/8d3e8e9865e42394-31/s1280x1920/a3fa265f6a1e5de2fde7a8500bc4575a7f139f99.png',
            description:
              'Lorem ipsum dolor sit amet. Nam nemo nihil quo placeat repellendus hic nemo voluptate. Ex explicabo iusto qui rerum autem quo quis sint non repellendus aperiam aut praesentium culpa hic adipisci sint quo quidem saepe. A explicabo voluptatem non neque facere est voluptas corporis et inventore tenetur et totam temporibus rem sunt inventore. </p><p>Ut provident sint ut pariatur consequatur aut nobis quaerat. Aut eligendi odit aut suscipit quisquam cum possimus sunt? Vel reprehenderit autem id aliquam quaerat eos omnis galisum et consectetur rerum sed architecto earum qui quae sunt! Qui provident perspiciatis aut modi doloribus eos dolore magni. </p><p>Qui voluptates deserunt et doloremque neque quo iusto commodi ut molestiae eligendi et suscipit omnis aut cumque iusto et nesciunt tempore. Id saepe autem ut corrupti quas ut dolorem officia est quidem repudiandae et illo quia et nesciunt eveniet vel dolores amet.dsadasdasd',
            createdAt: 'Thu Oct 31 2024 13:33:50 GMT+0100 (Central European Standard Time)',
            updatedAt: 'Sun Nov 03 2024 13:16:17 GMT+0100 (Central European Standard Time)',
          },
        ],
      },
    },
  },
];

describe('DiaryCard.tsx snapshot test', () => {
  test('matches snapshot', () => {
    const { asFragment } = render(
      <>
        <MockedProvider mocks={mocks} addTypename={false}>
          <MemoryRouter>
            <DiaryCard destination={mockDiary} desktop={true} />
          </MemoryRouter>
        </MockedProvider>
      </>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});

describe('DiaryCard.tsx as Desktop', () => {
  beforeEach(() => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <MemoryRouter>
          <DiaryCard destination={mockDiary} desktop={true} />
          <Routes>
            <Route path="/DiaryPage" element={<TravelDiaryInfo diary={mockDiary} />} />
          </Routes>
        </MemoryRouter>
      </MockedProvider>,
    );
  });
  it('Render DiaryCard.tsx without error', async () => {
    expect(await screen.findByText(mockDiary.title)).toBeInTheDocument();
    expect(await screen.findByText('Continent: ' + mockDiary.continent)).toBeInTheDocument();
  });
});

describe('DiaryCard.tsx as Mobile', () => {
  beforeEach(() => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <MemoryRouter>
          <DiaryCard destination={mockDiary} desktop={false} />
          <Routes>
            <Route path="/DiaryPage" element={<TravelDiaryInfo diary={mockDiary} />} />
          </Routes>
        </MemoryRouter>
      </MockedProvider>,
    );
  });
  it('Render DiaryCard.tsx without error', async () => {
    expect(await screen.findByText(mockDiary.title)).toBeInTheDocument();
    expect(await screen.queryByText('Continent: ' + mockDiary.continent)).toBeNull();
  });
});

describe('DiaryCard.tsx click to Read More to TravelDiaryInfo.tsx', () => {
  beforeEach(() => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <MemoryRouter>
          <DiaryCard destination={mockDiary} desktop={true} />
          <Routes>
            <Route path="/DiaryPage" element={<TravelDiaryInfo diary={mockDiary} />} />
          </Routes>
        </MemoryRouter>
      </MockedProvider>,
    );
  });
  it('Render DiaryCard.tsx and Click to read more', async () => {
    expect(await screen.findByText(mockDiary.title)).toBeInTheDocument();
    const readMore = screen.getByText(mockDiary.title);
    expect(readMore).toBeDefined();
    expect(readMore).toBeInTheDocument();
    await userEvent.click(readMore);
    expect(screen.getByText(mockDiary.description)).toBeInTheDocument();
  });
});
