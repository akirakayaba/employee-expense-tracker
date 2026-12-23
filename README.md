# Employee Expense Tracker

Manage employees and their expenses, and turn them into expense reports.

## Features

- Create, edit and delete employees and expenses
- Build a report from an employee's expenses
- Export reports as PDF, with QR codes
- Cypress end-to-end tests

## Tech stack

Angular 20, Angular Material, Spring Boot, Java 25, Spring Data JPA, H2, iText, ZXing

## Getting started

API (in-memory H2 database, seeded on start):

```bash
git clone https://github.com/akirakayaba/employee-expense-tracker.git
cd employee-expense-tracker
cd server
./mvnw spring-boot:run
```

Client, in a second terminal:

```bash
cd client
npm install
npm start
```
