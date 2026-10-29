describe('Employee - Delete', () => {
  it('Visits the /employees page and deletes an employee', () => {
    cy.visit('/');
    cy.get('button').click();
    cy.contains('a', 'Employees').click();
    cy.wait(1000);

    // 1. Grab the text of the first employee row BEFORE deleting it
    // so we know what to check for later.
    cy.get('mat-list-item').first().invoke('text').as('employeeText');

    // 2. Click the first employee row to open the details view
    cy.get('mat-list-item').first().click();
    cy.wait(1000);

    // 3. Click the Delete button
    cy.get('button').contains('Delete').click();
    cy.wait(1000);
  });
});
