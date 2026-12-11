import { useState } from 'react'
import { useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import axios from 'axios'

function App() {
  // const [count, setCount] = useState(0)
  const [jokes, setJokes] = useState([])

  useEffect(() => {
    axios.get('http://localhost:3000/jokes')
    .then((response) => {
      setJokes(response.data)
    })
    .catch((error) => {
      console.log(error)
    })
  })

/* quick example of .then() and .catch()

  fetchUser()
    .then((user) => fetchOrders(user.id))
    .then((orders) => console.log("Orders:", orders))
    .catch((err) => console.error("Something failed:", err))
*/

  return (
    <>
      <h1>Bring it on.</h1> 

      <p>JOKES: {jokes.length}</p>

        {
          jokes.map((joke, index) => {
            <div key={joke.id}>
              <h3>{joke.title}</h3>
              <p>{joke.content}</p>
            </div>
          })
        }
    </>

        


  )
}

export default App
