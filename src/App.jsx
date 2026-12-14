import { useState } from 'react'
import './App.css'

function App() {

  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('')
  const [tenure, setTenure] = useState('')

  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  function calculateEMI() {

    const principal = Number(amount)
    const annualRate = Number(rate)
    const years = Number(tenure)

    // Input Validation
    if (amount === '' || rate === '' || tenure === '') {
      setError('Please fill in all fields.')
      setResult(null)
      return
    }

    if (principal <= 0 || principal > 100000000) {
      setError('Enter a valid loan amount.')
      setResult(null)
      return
    }

    if (annualRate < 0 || annualRate > 100) {
      setError('Interest rate must be between 0 and 100.')
      setResult(null)
      return
    }

    if (years <= 0 || years > 30) {
      setError('Tenure must be between 1 and 30 years.')
      setResult(null)
      return
    }

    // EMI Calculation
    const months = years * 12
    const monthlyRate = annualRate / 12 / 100

    let emi

    if (monthlyRate === 0) {
      emi = principal / months
    } else {
      const power = Math.pow(1 + monthlyRate, months)

      emi = principal * monthlyRate * power / (power - 1)
    }

    const totalPayment = emi * months
    const totalInterest = totalPayment - principal

    setResult({
      emi,
      totalInterest,
      totalPayment
    })

    setError('')
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(value)
  }

  return (
    <div className="app">
      <div className="calculator">

        <h1>Loan EMI Calculator</h1>
        <p>Calculate your monthly loan payments easily.</p>

        <div className="form-group">
          <label>Loan Amount (₹)</label>
          <input
            type="number"
            placeholder="Enter loan amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Annual Interest Rate (%)</label>
          <input
            type="number"
            placeholder="Enter interest rate"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Loan Tenure (Years)</label>
          <input
            type="number"
            placeholder="Enter loan tenure"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
          />
        </div>

        <button type="button" onClick={calculateEMI}>
          Calculate EMI
        </button>

        {error && <p className="error">{error}</p>}

        <div className="results">
          <h2>Loan Details</h2>

          <p>
            Monthly EMI: {result ? formatCurrency(result.emi) : '₹0'}
          </p>

          <p>
            Total Interest: {result ? formatCurrency(result.totalInterest) : '₹0'}
          </p>

          <p>
            Total Payment: {result ? formatCurrency(result.totalPayment) : '₹0'}
          </p>
        </div>

      </div>
    </div>
  )
}

export default App
