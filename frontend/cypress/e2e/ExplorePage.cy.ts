describe('Render and check if ExplorePage.tsx has the expected components with a data request', () => {
  beforeEach(() => {
    // Set viewport to a 13inch desktop <3
    //I'm having femboys in background as I code, frfr ekte basement dwelling coder type shi
    cy.viewport(1280, 720);
    cy.visit('http://it2810-30.idi.ntnu.no/project2/#/LoginPage');
    cy.get('[aria-label="Log in as admin"]').click();
    cy.get('.MuiContainer-root > .MuiButtonBase-root').click();
  });

  /**
   * As a user I want to navigate to the ExplorPage and see different TravelCards.
   */

  it('Come to HomePage.tsx, and click on the NavBar to get to ExplorePage.tsx', () => {
    cy.visit('http://it2810-30.idi.ntnu.no/project2/#/project2');
    cy.get('.css-1t6c9ts > #Explore').should('exist').should('have.text', 'Explore').click();
  });

  it('ExplorePage renders 3 diaries at a time until pagination', () => {
    cy.visit('http://it2810-30.idi.ntnu.no/project2/#/ExplorePage');
    cy.get('.MuiGrid2-container').should('exist').children().should('have.length', 3);
  });

  it('Click LikeButton', () => {
    cy.visit('http://it2810-30.idi.ntnu.no/project2/#/ExplorePage');
    const normalButton = cy.get('.normalButton').first();
    if (normalButton.should('exist')) {
      normalButton.should('exist').click();
      cy.get('.likedButton').first().should('exist');
    } else {
      const likedButton = cy.get('.likedButton').first();
      likedButton.should('exist').click();
      cy.get('.normalButton').first().should('exist');
    }
  });
});
