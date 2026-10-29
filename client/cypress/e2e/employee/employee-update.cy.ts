describe('Employee - Update', () => {
  it('Visits the /employees page and deletes an employee', () => {
    cy.visit('/');
    cy.get('button').click();
    cy.contains('a', 'Employees').click();
    cy.wait(1000);
    cy.get('mat-list-item').first().click();
    cy.wait(1000);
    cy.get('input[formcontrolname=firstName]').clear();
    cy.get('input[formcontrolname=firstName]').click({ force: true }).type('Peter');
    cy.get('button').contains('Save').click();
    cy.wait(1000);
    cy.contains('Peter');
  });
});
