describe('Test Searchbar.tsx functionalities', () => {
  beforeEach(() => {
    cy.viewport(1280, 720);
    cy.visit('http://localhost:5173/project2#/ExplorePage');
    cy.get('[aria-label="Log in as admin"]').click();
    cy.get('.css-afhea4-MuiButtonBase-root-MuiButton-root').click()
  });

  it('Sort diaries based on newest entries', () => {
    cy.get('.MuiBox-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root > .MuiTypography-root').click();
    cy.get(':nth-child(2) > .MuiButtonBase-root > .MuiListItemText-root > .MuiTypography-root').click();
    const newestDiaries = cy.get('.MuiGrid2-container').children();
    cy.get('.MuiListItem-padding > .MuiButtonBase-root > .MuiListItemText-root > .MuiTypography-root').click();
    const unSortedDiaries = cy.get('.MuiGrid2-container').children();
    unSortedDiaries.should('not.equal', newestDiaries);
  });

  it('Sort diaries based on oldest entries', () => {
    cy.get('.MuiBox-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root > .MuiTypography-root').click();
    cy.get('.MuiList-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root > .MuiTypography-root').click();
    const oldestDiaries = cy.get('.MuiGrid2-container').children();
    cy.get('.MuiListItem-padding > .MuiButtonBase-root > .MuiListItemText-root > .MuiTypography-root').click();
    const unSortedDiaries = cy.get('.MuiGrid2-container').children();
    unSortedDiaries.should('not.equal', oldestDiaries);
  });

  it('Check that sorting on oldest vs. newest does not result in the same order of diary entries', () => {
    cy.get('.MuiBox-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root > .MuiTypography-root').click();
    cy.get('.MuiList-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root > .MuiTypography-root').click();
    const oldestDiaries = cy.get('.MuiGrid2-container').children();
    cy.get(':nth-child(2) > .MuiButtonBase-root > .MuiListItemText-root > .MuiTypography-root').click();
    const newestDiaries = cy.get('.MuiGrid2-container').children();
    newestDiaries.should('not.equal', oldestDiaries);
  });
});
