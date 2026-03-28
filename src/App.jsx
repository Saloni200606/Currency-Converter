import logo from './currency.gif';
import './App.css'
import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {

  const [exchangeRates, setExchangeRates] = useState({});

  const [amount, setAmount] = useState(0);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState(null);

  useEffect(() => {
    const apiUrl = `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`

    // api is called using axios
    axios.get(apiUrl)
    .then(
      response => {
          setExchangeRates(response.data.rates);
      }
    )
    .catch(error => {
      console.log("error fetching exchange rates:", error)
    });
    

  }, [fromCurrency])


  useEffect(() => {
    const conversionRates = exchangeRates[toCurrency];
    if(conversionRates) {
      const converted = amount * conversionRates;
      setConvertedAmount(converted.toFixed(2));
    }
  }, [amount, fromCurrency, toCurrency, exchangeRates])

  const handleChange = (e) => {
    const {name, value} = e.target;

    switch(name) {
      case 'amount':
        setAmount(value);
        break;

        case 'fromCurrency':
          setFromCurrency(value);
          break;

          case 'toCurrency':
            setToCurrency(value);
            break;
    }

  }

  return (
    <>
      <div className="card">
        <img src={logo} width="60" alt="test" />
        <h1 className='heading'>Currency Coverter</h1>

        <div className="curr-exchange">

          <div className="inp-container">
            <label className='input-label'>Amount:</label>

            <input type="number" name='amount' className='input-field'
             value={amount} onChange={handleChange}/>

          </div>

          <div className="inp-container">
            <label className='input-label'>From Currency:</label>

            <select name="fromCurrency" value={fromCurrency}
            className='input-field' onChange={handleChange}>

              {
                Object.keys(exchangeRates).map(currency => (
                  <option key = {currency} values = {currency}>
                    {currency}
                    </option>
                ))
              }

            </select>
          </div>

          <div className="inp-container">
            <label className='input-label'>To Currency:</label>

            <select name="toCurrency" className='input-field'
            value={toCurrency} onChange={handleChange}>

              {
                Object.keys(exchangeRates).map(currency => (
                  <option key = {currency} value={currency}>
                    {currency}
                  </option>
                ))
              }
            </select>
          </div>

          <div className="output">
            <h2>Converted Amount: <b>{convertedAmount}</b></h2>
          </div>

        </div>
      </div>
    </>
  )
}

export default App
