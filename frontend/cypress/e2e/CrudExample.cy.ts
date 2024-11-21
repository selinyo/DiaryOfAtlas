it('Create Diary', () => {
  cy.visit('http://localhost:5173/project2#/CreatePage');

  cy.get('.scrollArea > .MuiBox-root >').children().eq(1).type('Norway was amazing!');

  cy.get('.scrollArea > .MuiBox-root >')
    .children()
    .eq(3)
    .type(
      'https://www.norden.org/sites/default/files/styles/content_size_800/public/images/Lysefjorden617316.jpeg?itok=WohIOQon',
    );

  cy.get('.scrollArea > .MuiBox-root >').children().eq(5).type('norw {enter}');

  const createButton = cy.get('.scrollArea > .MuiBox-root > .MuiButtonBase-root');
  createButton.click();

  cy.get('.MuiBox-root > p').should('exist');

  cy.get('.scrollArea > .MuiBox-root >')
    .children()
    .eq(8)
    .should('exist')
    .type('Norway was such a beatiful country and met a lof of cool people!');

  createButton.click();

  cy.get('.MuiDialogContent-root > .MuiTypography-root').should('exist');

  cy.get('.MuiDialogActions-root > .MuiButtonBase-root').should('exist').click();

  cy.get('.css-1t6c9ts > #Explore').should('exist').should('have.text', 'Explore').click();

  cy.get(':nth-child(1) > .MuiPaper-root > .css-bl6pml-MuiTypography-root').should('have.text', 'Norway was amazing!');

  cy.get(':nth-child(1) > .MuiPaper-root > .MuiCardActions-root > [aria-label="edit diary"]').should('exist').click();

  cy.get('.MuiDialogContent-root')
    .children()
    .eq(1)
    .should('exist')
    .click()
    .type('New Norway trip title, it was still good!{enter}');

  cy.get(':nth-child(1) > .MuiPaper-root > .css-bl6pml-MuiTypography-root').should(
    'have.text',
    'New Norway trip title, it was still good!',
  );

  cy.get(':nth-child(1) > .MuiPaper-root > .MuiCardActions-root > [aria-label="delete diary"]').should('exist').click();

  cy.wait(1000);

  cy.get(':nth-child(2) > .MuiPaper-root > .MuiCardActions-root > [aria-label="edit diary"]').click();

  cy.get('.MuiDialogContent-root').children().eq(1).should('exist').click().type('{enter}');

  cy.get(':nth-child(1) > .MuiPaper-root > .css-bl6pml-MuiTypography-root').should(
    'not.have.text',
    'New Norway trip title, it was still good!',
  );
});
