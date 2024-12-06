describe('Test Searchbar.tsx functionalities', () => {
  beforeEach(() => {
    cy.viewport(1280, 720);
    cy.visit('http://it2810-30.idi.ntnu.no/project2/#/LoginPage');
    cy.get('[aria-label="Log in as admin"]').click();
    cy.get('.MuiContainer-root > .MuiButtonBase-root').click()

    cy.visit('http://it2810-30.idi.ntnu.no/project2/#/ExplorePage');

  });

  it('Search for some keyword', () => {
    cy.get('.MuiInputBase-input').should('exist').type('Asia');
    cy.get('.MuiGrid2-container').should('exist').children().should('contain.text', 'Continent: Asia');

    cy.get('.MuiInputBase-input').should('exist').clear();
    cy.get('.MuiInputBase-input').should('exist').type('Norway');
    cy.get('.MuiGrid2-container').should('exist').children().should('contain.text', 'Country: Norway');

    cy.get('.MuiInputBase-input').should('exist').clear();
    cy.get('.MuiInputBase-input').should('exist').type('dsafhgosifhoiaifaonrvowoirr jjqh');
    cy.get('.MuiGrid2-root > .MuiTypography-root').should('exist');


  });

  /*it('Check that the search result matches database query result', () => {
        
    })*/
});
