describe('Test Searchbar.tsx functionalities', () => {
    beforeEach(() => {
      cy.viewport(1280, 720);
      cy.visit('http://localhost:5173/project2#/ExplorePage');
    });

    it('Search for some keyword', () => {
        cy.get('.MuiInputBase-input').should('exist').type('Asia');
        cy.get('.MuiGrid2-container').should('exist').children().should('contain.text', 'Asia');

        cy.get('.MuiInputBase-input').should('exist').clear();
        cy.get('.MuiInputBase-input').should('exist').type('Djibouti');
        cy.get('.MuiGrid2-container').should('exist').children().should('contain.text', 'Djibouti');
        })
    
    /*it('Check that the search result matches database query result', () => {
        
    })*/
      
    });