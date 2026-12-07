import './App.css'
import DesignCard from './components/DesignCard'
function App() {
let myObj = {
  username: 'Manan',
  age: 21

}

let NewArr = [1,3,4,5]
  return (
    <>
      <DesignCard username='Manan' someObj={myObj}/>
    </>
  )
}

export default App
