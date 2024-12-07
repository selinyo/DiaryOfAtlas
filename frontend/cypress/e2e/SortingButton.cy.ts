describe('Test Searchbar.tsx functionalities', () => {
  beforeEach(() => {
    cy.viewport(1280, 720);
    cy.visit('http://it2810-30.idi.ntnu.no/project2/#/ExplorePage');
    cy.get('[aria-label="Log in as admin"]').click();
    cy.get('.MuiContainer-root > .MuiButtonBase-root').click();
  });

  it('Sort diaries based on newest entries', () => {
    cy.get('#demo-customized-button').click();
    cy.get('#demo-customized-menu > .MuiPaper-root > .MuiList-root > :nth-child(2)').click();
    const newestDiaries = cy.get('.MuiGrid2-container').children();
    cy.get('.MuiPaper-root > .MuiList-root > :nth-child(4)').click();
    const unSortedDiaries = cy.get('.MuiGrid2-container').children();
    unSortedDiaries.should('not.equal', newestDiaries);
  });

  it('Sort diaries based on oldest entries', () => {
    cy.get('#demo-customized-button').click();
    cy.get('#demo-customized-menu > .MuiPaper-root > .MuiList-root > [tabindex="0"]').click();
    const oldestDiaries = cy.get('.MuiGrid2-container').children();
    cy.get('.MuiPaper-root > .MuiList-root > :nth-child(4)').click();
    const unSortedDiaries = cy.get('.MuiGrid2-container').children();
    unSortedDiaries.should('not.equal', oldestDiaries);
  });

  it('Check that sorting on oldest vs. newest does not result in the same order of diary entries', () => {
    cy.get('#demo-customized-button').click();
    cy.get('#demo-customized-menu > .MuiPaper-root > .MuiList-root > [tabindex="0"]').click();
    const oldestDiaries = cy.get('.MuiGrid2-container').children();
    cy.get('#demo-customized-menu > .MuiPaper-root > .MuiList-root > :nth-child(2)').click();
    const newestDiaries = cy.get('.MuiGrid2-container').children();
    newestDiaries.should('not.equal', oldestDiaries);
  });
});
