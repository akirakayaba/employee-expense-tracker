describe('Employee - Create', () => {
  it('Visits the /employees page and creates an employee', () => {
    cy.visit('/');
    cy.get('button').click();
    cy.contains('a', 'Employees').click();
    cy.wait(1000);

    // Click + to open blank create form
    cy.get('.add-employee-btn').click();
    cy.wait(500);

    cy.get('input[formcontrolname=title]').type('Mr.');
    cy.get('input[formcontrolname=firstName]').type('Priyank');
    cy.get('input[formcontrolname=lastName]').type('Bhatt');
    cy.get('input[formcontrolname=phone]').type('(555)555-5555');
    cy.get('input[formcontrolname=email]').type('tt@email.com');

    cy.get('button').contains('Save').click();
    cy.wait(1000);
    cy.contains('Priyank').should('be.visible');
  });
});
