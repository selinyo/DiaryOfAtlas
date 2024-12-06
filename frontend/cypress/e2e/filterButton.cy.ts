describe('Filter DiaryCard.tsx-components based on continent and country', () => {
    beforeEach(() => {
        cy.viewport(1280, 720);
        cy.visit('http://localhost:5173/project2#/LoginPage');
        cy.get('[aria-label="Log in as admin"]').click();
        cy.get('.css-afhea4-MuiButtonBase-root-MuiButton-root').click();
        cy.visit('http://localhost:5173/project2#/ExplorePage');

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
        cy.get('.scrollArea > .MuiBox-root >')
        .children()
        .eq(7)
        .should('exist')
        .type('Norway was such a beatiful country and met a lof of cool people!');

        createButton.click();
        cy.get('.MuiDialogActions-root > .MuiButtonBase-root').should('exist').click();

        cy.get('.css-1t6c9ts > #Explore').should('exist').should('have.text', 'Explore').click();

      });

    it('Filter diary entries based on a specific continent', () => {
        cy.get('.css-1o927kb-MuiButtonBase-root-MuiButton-root').click()
        cy.get('.css-b7dj7n-MuiList-root > .css-19f6boz-MuiListItem-root > .MuiListItemButton-root > .MuiListItemIcon-root > .MuiButtonBase-root').click()
        cy.get('#menu1 > .MuiPaper-root > .MuiList-root > :nth-child(3)').click()
        cy.get('body').click();
        const children = cy.get('.MuiGrid2-container').should('exist').children();
        if (children.should('exist')) {
            cy.get('.MuiGrid2-container').should('exist').children().should('contain.text', 'Continent: Europe');
        }
    
    })

    it('Filter diary entries based on a specific country', () => {
        cy.get('.css-1o927kb-MuiButtonBase-root-MuiButton-root').click()
        cy.get('.css-1nmizyo-MuiList-root > .css-19f6boz-MuiListItem-root > .MuiListItemButton-root > .MuiListItemIcon-root > .MuiButtonBase-root').click()
        cy.get('.MuiList-root > :nth-child(134)').click()
        const children = cy.get('.MuiGrid2-container').should('exist').children()
        if (children.should('exist')) {
            cy.get('.MuiGrid2-container').should('exist').children().should('contain.text', 'Country: Norway');
        }
        
    })


    it('Filter based on a specific continent, then a specific country belonging to that continent', () => {
        cy.get('.css-1o927kb-MuiButtonBase-root-MuiButton-root').click()
        cy.get('.css-b7dj7n-MuiList-root > .css-19f6boz-MuiListItem-root > .MuiListItemButton-root > .MuiListItemIcon-root > .MuiButtonBase-root').click()
        cy.get('#menu1 > .MuiPaper-root > .MuiList-root > :nth-child(3)').click()
        cy.get('.css-1nmizyo-MuiList-root > .css-19f6boz-MuiListItem-root > .MuiListItemButton-root > .MuiListItemIcon-root > .MuiButtonBase-root').click()
        cy.get('.MuiList-root > :nth-child(35)').click()
        const children = cy.get('.MuiGrid2-container').should('exist').children();
        if (children.should('exist')) {
            cy.get('.MuiGrid2-container').should('exist').children().should('contain.text', 'Continent: Europe').and('contain.text', 'Country: Norway');
        }
    })

    it('Filter diary entries based on a specific country, then on a continent that the country does not belong to', () => {
        cy.get('.css-1o927kb-MuiButtonBase-root-MuiButton-root').click()
        cy.get('.css-1nmizyo-MuiList-root > .css-19f6boz-MuiListItem-root > .MuiListItemButton-root > .MuiListItemIcon-root > .MuiButtonBase-root').click()
        cy.get('.MuiList-root > :nth-child(134)').click()
        
        cy.get('body').click()

        cy.get('.css-1o927kb-MuiButtonBase-root-MuiButton-root').click()
        cy.get(':nth-child(1) > .css-19f6boz-MuiListItem-root > .MuiListItemButton-root > .MuiListItemIcon-root > .MuiButtonBase-root').click()
        cy.get('#menu1 > .MuiPaper-root > .MuiList-root > :nth-child(2)').click()
        const children = cy.get('.MuiGrid2-container').should('exist').children();
        if (children.should('exist')) {
            cy.get('.MuiGrid2-container').should('exist').children().should('contain.text', 'Continent: Asia').and('not.contain.text', 'Country: Djibouti');
        } else {
            cy.get('.MuiGrid2-root > .MuiTypography-root').should('exist')
        }

    })
})