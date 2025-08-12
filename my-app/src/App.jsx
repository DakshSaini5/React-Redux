import { useState } from 'react'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from './features/counter/counterSlice';

function App() {
  const [Amount, setAmount] = useState(0)
  const count = useSelector((state) =>  state.counter.value)
  const dispatch = useDispatch();

  function handleIncrementClick () {
      dispatch(increment())
  }

  function handleDecrementClick () {
      dispatch(decrement())
  }
  function handleReset () {
      dispatch(reset())
  } 
  function handleIncrementByAmount () {
    dispatch(incrementByAmount(Amount))
  }

  return (
   <div className='container'>
      <button onClick={handleIncrementClick}> + </button>
       <p> Count : {count} </p>
      <button onClick={handleDecrementClick}> - </button>
      <br />
      <button onClick={handleReset}> Reset </button>
      <br />
      <input type='Number' 
        value = {Amount}
        onChange ={(e ) => setAmount(e.target.value)}
        />
      <br />
      <button onClick={handleIncrementByAmount}> Inc By Amount </button>
   </div>
  )
}

export default App
