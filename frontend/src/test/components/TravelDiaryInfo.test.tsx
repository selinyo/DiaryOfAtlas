import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { ObjectId } from 'bson';
import { Diary, CommentProps } from '../../models/ApiSchema.ts';
import { GET_COMMENTS, GET_DIARIES_BY_ID } from '../../api/apolloQueries.ts';
import TravelDiaryInfo from '../../components/TravelDiaryInfo.tsx';
import { describe, expect } from 'vitest';
import { MockedProvider } from '@apollo/client/testing';

const mockID = new ObjectId('6723792e737ce3a606ea3c94');
const mockComment: CommentProps[] = [
  {
    userName: 'Anonymous',
    _id: new ObjectId('6723808b7e653cd36846a0a6'),
    text: 'IS THAT THE DENDRO ARCHON *DIES OF POGGERS',
    createdAt: 'Thu Oct 31 2024 14:05:15 GMT+0100 (Central European Standard Time)',
    updatedAt: 'Thu Oct 31 2024 14:05:15 GMT+0100 (Central European Standard Time)',
  },
  {
    userName: 'Anonymous',
    _id: new ObjectId('6725283c51d939f4148b39ae'),
    text: "No dumbo it's Kaveh",
    createdAt: 'Fri Nov 01 2024 20:13:00 GMT+0100 (Central European Standard Time)',
    updatedAt: 'Fri Nov 01 2024 20:13:00 GMT+0100 (Central European Standard Time)',
  },
  {
    userName: 'Anonymous',
    _id: new ObjectId('6725284751d939f4148b39b5'),
    text: 'Broke ass hoe above or below me yall',
    createdAt: 'Fri Nov 01 2024 20:13:11 GMT+0100 (Central European Standard Time)',
    updatedAt: 'Fri Nov 01 2024 20:13:11 GMT+0100 (Central European Standard Time)',
  },
];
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
  {
    request: {
      query: GET_COMMENTS,
      variables: {
        diaryID: mockID,
      },
    },
    result: {
      data: {
        getComments: [
          {
            userName: 'Anonymous',
            _id: '6723808b7e653cd36846a0a6',
            text: 'IS THAT THE DENDRO ARCHON *DIES OF POGGERS',
            createdAt: 'Thu Oct 31 2024 14:05:15 GMT+0100 (Central European Standard Time)',
            updatedAt: 'Thu Oct 31 2024 14:05:15 GMT+0100 (Central European Standard Time)',
          },
          {
            userName: 'Anonymous',
            _id: '6725283c51d939f4148b39ae',
            text: "No dumbo it's Kaveh",
            createdAt: 'Fri Nov 01 2024 20:13:00 GMT+0100 (Central European Standard Time)',
            updatedAt: 'Fri Nov 01 2024 20:13:00 GMT+0100 (Central European Standard Time)',
          },
          {
            userName: 'Anonymous',
            _id: '6725284751d939f4148b39b5',
            text: 'Broke ass hoe above or below me yall',
            createdAt: 'Fri Nov 01 2024 20:13:11 GMT+0100 (Central European Standard Time)',
            updatedAt: 'Fri Nov 01 2024 20:13:11 GMT+0100 (Central European Standard Time)',
          },
        ],
      },
    },
  },
];

describe('TravelDiaryInfo.tsx snapshot test', () => {
  test('matches snapshot', () => {
    const { asFragment } = render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <TravelDiaryInfo diary={mockDiary} />
      </MockedProvider>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});

describe('TravelDiaryInfoRender', () => {
  beforeEach(() => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <TravelDiaryInfo diary={mockDiary} />
      </MockedProvider>,
    );
  });

  it('Render TravelDiaryInfo without error', async () => {
    expect(await screen.findByText(mockDiary.title)).toBeInTheDocument();
    expect(await screen.findByText(mockDiary.description)).toBeInTheDocument();
    expect(await screen.findByText('Written by: ' + mockDiary.username)).toBeInTheDocument();
  });

  it('Render TravelDiaryInfo Comments Without Error', async () => {
    expect(await screen.findByText(mockComment[0].text)).toBeInTheDocument();
    expect(await screen.findByText(mockComment[1].text)).toBeInTheDocument();
    expect(await screen.findByText(mockComment[2].text)).toBeInTheDocument();
  });
});
