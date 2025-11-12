import React,{useState} from 'react'

const App = () => {
  const [num, setfirst] = useState(0)
function increasenum(){
  setfirst(num+1);

}
function decreasenum(){
  setfirst(num-1);

}

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={increasenum}>
        Increase
      </button>
      <button onClick={decreasenum}>Decrese</button>
    </div>
  )
}

export default App