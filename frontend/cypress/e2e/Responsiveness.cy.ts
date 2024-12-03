describe('Test the responsiveness of the application', () => {
    beforeEach(() => {
      cy.viewport(1280, 720);
      cy.visit('http://localhost:5173/project2#/ExplorePage');
    });

    it('Check that the buttons in the navbar turns into a hamburger menu', () => {
        cy.viewport(320, 480);
        if (cy.get('.css-1lvtzne > .MuiButtonBase-root').should('exist')) {
            cy.get('.css-1lvtzne > .MuiButtonBase-root').click();

            cy.get('.MuiPaper-root > .MuiList-root').should('exist');
            cy.get('[aria-label="Create"] > .MuiTypography-root').click();
            cy.url().should('equal', 'http://localhost:5173/project2#/CreatePage');

        }

    })
})