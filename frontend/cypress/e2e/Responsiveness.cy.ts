describe('Test the responsiveness of the application', () => {
  beforeEach(() => {
    cy.viewport(1280, 720);
    cy.visit('http://it2810-30.idi.ntnu.no/project2/#/ExplorePage');
    cy.get('[aria-label="Log in as admin"]').click();
    cy.get('.MuiContainer-root > .MuiButtonBase-root').click();
  });

  it('Check that the buttons in the navbar turns into a hamburger menu, and check that the menu works', () => {
    cy.viewport(320, 480);
    if (cy.get('.css-1lvtzne > .MuiButtonBase-root').should('exist')) {
      cy.get('.css-1lvtzne > .MuiButtonBase-root').click();

      cy.get('.MuiPaper-root > .MuiList-root').should('exist');
      cy.get('.MuiList-root > [aria-label="Go to Create page"]').click();
      cy.url().should('equal', 'http://it2810-30.idi.ntnu.no/project2/#/CreatePage');
    }
  });

  it('DiaryCards should be small enough to fit the mobile version viewport size', () => {
    cy.get('.scrollArea > .MuiContainer-root')
      .children()
      //@ts-expect-error Code works fine, but there are linting issues
      .should((el) => expect(el.width()).lt(1280));

    cy.viewport(320, 480);
    //-@ts-expect-error Error expected
    cy.get('.scrollArea > .MuiContainer-root')
      .children()
      //@ts-expect-error Code works fine, but there are linting issues
      .should((el) => expect(el.width()).lt(320));
  });
});
