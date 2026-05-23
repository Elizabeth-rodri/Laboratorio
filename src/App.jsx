import { useState } from 'react'
import Header  from './component/Header/Header.component.jsx'
import BodyComponents from './component/Body/Body.component.jsx'
import Footer from './component/Footer/Footer.component.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header />
    <BodyComponents />
    <Footer />
    </>
    
  )
   
}

export default App
