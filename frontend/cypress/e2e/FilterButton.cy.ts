describe('Filter DiaryCard.tsx-components based on continent and country', () => {
    beforeEach(() => {
        cy.viewport(1280, 720);
        cy.visit('http://localhost:5173/project2#/ExplorePage');
      });

    it('Filter diary entries based on a specific continent', () => {
        cy.get('.scrollArea > :nth-child(4) > .MuiButtonBase-root').click()
        cy.get(':nth-child(1) > .css-19f6boz-MuiListItem-root > .MuiListItemButton-root > .MuiListItemIcon-root > .MuiButtonBase-root').click()
        cy.get('#menu1 > .MuiPaper-root > .MuiList-root > [tabindex="0"]').click()
        cy.get('body').click();
        const children = cy.get('.MuiGrid2-container').should('exist').children();
        if (children.should('exist')) {
            cy.get('.MuiGrid2-container').should('exist').children().should('contain.text', 'Continent: Africa');
        } else {
            cy.get('.MuiGrid2-root > .MuiTypography-root').should('exist')
        }
    
    })

    it('Filter diary entries based on a specific country', () => {
        cy.get('.scrollArea > :nth-child(4) > .MuiButtonBase-root').click()
        cy.get(':nth-child(3) > .css-19f6boz-MuiListItem-root > .MuiListItemButton-root > .MuiListItemIcon-root > .MuiButtonBase-root').click()
        cy.get('.MuiList-root > :nth-child(14)').click()
        const children = cy.get('.MuiGrid2-container').should('exist').children()
        if (children.should('exist')) {
            cy.get('.MuiGrid2-container').should('exist').children().should('contain.text', 'Country: Djibouti');
        } else {
            cy.get('.MuiGrid2-root > .MuiTypography-root').should('exist')
        }
        
    })


    it('Filter based on a specific continent, then a specific country belonging to that continent', () => {
        cy.get('.scrollArea > :nth-child(4) > .MuiButtonBase-root').click()
        cy.get(':nth-child(1) > .css-19f6boz-MuiListItem-root > .MuiListItemButton-root > .MuiListItemIcon-root > .MuiButtonBase-root').click()
        cy.get('#menu1 > .MuiPaper-root > .MuiList-root > [tabindex="0"]').click()
        cy.get(':nth-child(3) > .css-19f6boz-MuiListItem-root > .MuiListItemButton-root > .MuiListItemIcon-root > .MuiButtonBase-root').click()
        cy.get('.MuiList-root > :nth-child(14)').click()
        const children = cy.get('.MuiGrid2-container').should('exist').children();
        if (children.should('exist')) {
            cy.get('.MuiGrid2-container').should('exist').children().should('contain.text', 'Continent: Africa').and('contain.text', 'Country: Djibouti');
        } else {
            cy.get('.MuiGrid2-root > .MuiTypography-root').should('exist')
        }
    })

    it('Filter diary entries based on a specific country, then on a continent that the country does not belong to', () => {
        cy.get('.scrollArea > :nth-child(4) > .MuiButtonBase-root').click()
        cy.get(':nth-child(3) > .css-19f6boz-MuiListItem-root > .MuiListItemButton-root > .MuiListItemIcon-root > .MuiButtonBase-root').click()
        cy.get('.MuiList-root > :nth-child(14)').click()
        
        cy.get('body').click()

        cy.get('.scrollArea > :nth-child(4) > .MuiButtonBase-root').click()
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