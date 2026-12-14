# Loan EMI Calculator

A simple and responsive Loan EMI Calculator built using React and CSS. It helps users calculate their monthly EMI, total interest, and total payment based on the loan amount, annual interest rate, and loan tenure.

## Features

- Calculate monthly loan EMI.
- Display total interest payable.
- Display total payment amount.
- Input validation for loan amount, interest rate, and tenure.
- Supports zero interest rate.
- Indian Rupee currency formatting.
- Responsive design for different screen sizes.

## Technologies Used

- React.js
- JavaScript
- CSS
- Vite

## EMI Calculation

The calculator uses the standard EMI formula:

EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)

Where:
- P = Principal loan amount
- r = Monthly interest rate
- n = Total number of monthly installments

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/bavithra-dev/loan-emi-calculator.git
```

### 2. Navigate to the project folder

```bash
cd loan-emi-calculator
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Author

Bavithra R.