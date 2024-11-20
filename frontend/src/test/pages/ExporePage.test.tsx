import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { MockedProvider } from '@apollo/client/testing';
import ExplorePage from '../../pages/ExplorePage.tsx';
import jest from 'jest-mock';
import { ObjectId } from 'bson';
import {  Diary } from '../../models/ApiSchema.ts';
import {  GET_COUNTRIES, SEARCH_FOR_DIARIES } from '../../api/apolloQueries.ts';


const mockID = new ObjectId('6723792e737ce3a606ea3c94');

const mockDiary: Diary = {
  id: 0,
  _id: mockID,
  title: 'Djibouti',
  continent: 'Africa',
  country: 'Djibouti',
  username: 'Anonymous',
  img: 'https://64.media.tumblr.com/b2ac7ef3fa6472e33d412d57a3412756/8d3e8e9865e42394-31/s1280x1920/a3fa265f6a1e5de2fde7a8500bc4575a7f139f99.png',
  description: 'Lorem ipsum dolor sit amet. Nam nemo nihil quo placeat repellendus hic nemo voluptate. Ex explicabo iusto qui rerum autem quo quis sint non repellendus aperiam aut praesentium culpa hic adipisci sint quo quidem saepe. A explicabo voluptatem non neque facere est voluptas corporis et inventore tenetur et totam temporibus rem sunt inventore. </p><p>Ut provident sint ut pariatur consequatur aut nobis quaerat. Aut eligendi odit aut suscipit quisquam cum possimus sunt? Vel reprehenderit autem id aliquam quaerat eos omnis galisum et consectetur rerum sed architecto earum qui quae sunt! Qui provident perspiciatis aut modi doloribus eos dolore magni. </p><p>Qui voluptates deserunt et doloremque neque quo iusto commodi ut molestiae eligendi et suscipit omnis aut cumque iusto et nesciunt tempore. Id saepe autem ut corrupti quas ut dolorem officia est quidem repudiandae et illo quia et nesciunt eveniet vel dolores amet.dsadasdasd',
  createdAt: new Date('Thu Oct 31 2024 13:33:50 GMT+0100 (Central European Standard Time)').toDateString(),
  updatedAt: new Date('Sun Nov 03 2024 13:16:17 GMT+0100 (Central European Standard Time)').toDateString()
};

const mockCountry = {
  _id: '671b69a9de707c9dbb23ba62',
  Country: 'Algeria',
  Continent: 'Africa'
};

const mocks =
  [{
    request: {
      query: GET_COUNTRIES,
      variables: {}
    },
    result: {
      data: {
        getCountries: [{   _id: '671b69a9de707c9dbb23ba62',
          Country: 'Algeria',
          Continent: 'Africa' }] }
    }
  },
    {
      request: {
        query: SEARCH_FOR_DIARIES,
        variables:
          { 'searchTerm': null, 'offset': 0, 'sorting': null, 'country': '', 'continent': '', 'term': null, 'limit': 4 }
      },
      result: {
        data: {
          getDiariesById: [{
            _id: '6723792e737ce3a606ea3c94',
            title: 'Djibouti',
            continent: 'Africa',
            country: 'Djibouti',
            username: 'Anonymous',
            img: 'https://64.media.tumblr.com/b2ac7ef3fa6472e33d412d57a3412756/8d3e8e9865e42394-31/s1280x1920/a3fa265f6a1e5de2fde7a8500bc4575a7f139f99.png',
            description: 'Lorem ipsum dolor sit amet. Nam nemo nihil quo placeat repellendus hic nemo voluptate. Ex explicabo iusto qui rerum autem quo quis sint non repellendus aperiam aut praesentium culpa hic adipisci sint quo quidem saepe. A explicabo voluptatem non neque facere est voluptas corporis et inventore tenetur et totam temporibus rem sunt inventore. </p><p>Ut provident sint ut pariatur consequatur aut nobis quaerat. Aut eligendi odit aut suscipit quisquam cum possimus sunt? Vel reprehenderit autem id aliquam quaerat eos omnis galisum et consectetur rerum sed architecto earum qui quae sunt! Qui provident perspiciatis aut modi doloribus eos dolore magni. </p><p>Qui voluptates deserunt et doloremque neque quo iusto commodi ut molestiae eligendi et suscipit omnis aut cumque iusto et nesciunt tempore. Id saepe autem ut corrupti quas ut dolorem officia est quidem repudiandae et illo quia et nesciunt eveniet vel dolores amet.dsadasdasd',
            createdAt: 'Thu Oct 31 2024 13:33:50 GMT+0100 (Central European Standard Time)',
            updatedAt: 'Sun Nov 03 2024 13:16:17 GMT+0100 (Central European Standard Time)'
          }]
        }
      }
    }];


describe('ExplorePage.tsx snapshot test', () => {
  beforeEach(() => {
    // IntersectionObserver isn't available in test environment
    const mockIntersectionObserver = jest.fn();
    mockIntersectionObserver.mockReturnValue({
      observe: () => null,
      unobserve: () => null,
      disconnect: () => null
    });
    // @ts-ignorep
    window.IntersectionObserver = mockIntersectionObserver;
  });
  test('matches snapshot', () => {
    const { asFragment } = render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <ExplorePage />
      </MockedProvider>
    );
    expect(asFragment()).toMatchSnapshot();
  });
});

describe('ExplorePageRender', () => {

  beforeEach(() => {
    const mockIntersectionObserver = jest.fn();
    mockIntersectionObserver.mockReturnValue({
      observe: () => null,
      unobserve: () => null,
      disconnect: () => null
    });
    // @ts-ignore
    window.IntersectionObserver = mockIntersectionObserver;
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <ExplorePage />
      </MockedProvider>
    );
  });
  /**
   *
   * */
  it('Render ExplorePage.tsx', async () => {
    expect(await screen.findByText('Explore diaries written by different users:')).toBeInTheDocument();

  });

  it('Render ExplorePage.tsx with a TravelDiaryCard', async () => {
    expect(await screen.findByText('No diaries available.')).toBeInTheDocument();

  });


});
