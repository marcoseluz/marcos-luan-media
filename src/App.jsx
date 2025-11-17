import { useState, useEffect  } from 'react'
import styles from'./App.module.css'

function App() {

   const [n1, setN1] = useState('')
   const [n2, setN2] = useState('') 
   const [n3, setN3] = useState('')
   const [n4, setN4] = useState('')
   const [n5, setN5] = useState('')
   const [n6, setN6] = useState('')
   const [respMedia] = useState('')

   const [error, setError] = useState( '')

   useEffect(() =>{ 
    if(n1 !== undefined && n2 !== undefined && !isNaN(n1) && !isNaN(n2) && n3 !== undefined && n4 !== undefined && isNaN(n3) && isNaN(n4) && n5 !== undefined && n6 !== undefined && isNaN(n5) && isNaN(n6)){
    setResp(parseFloat(n1) + parseFloat(n2) + parseFloat(n3) + parseFloat(n4) + parseFloat(n5) + parseFloat(n6)) / 6


      setError('')

    }else{
      setError('Digite suas notas')
    }

    }
 )


  return (
    <div className={styles.wrapAll}>
     <h1 className={styles.title}>Calcular media</h1>
     <p>Digite as suas notas para calcular</p>
     <div className={styles.wrap}>
      <input type="number" onChange={(e) => setN1(e.target.value)} value={n1} placeholder='Insira a sua nota'/>
      <input type="number" onChange={(e) => setN2(e.target.value)} value={n2} placeholder='Insira a sua nota'/>
      <input type="number" onChange={(e) => setN3(e.target.value)} value={n3} placeholder='Insira a sua nota '/>
      <input type="number" onChange={(e) => setN4(e.target.value)} value={n4} placeholder='Insira a sua nota'/>
      <input type="number" onChange={(e) => setN5(e.target.value)} value={n5} placeholder='Insira a sua nota'/>
      <input type="number" onChange={(e) => setN6(e.target.value)} value={n6} placeholder='Insira a sua nota'/>
     </div>

     <div className={styles.wrapResps}>
       <h2>Resultado das notas</h2>
       <h3>{respMedia?.toFixed}</h3>
     </div>

  
    
    </div>
  )
}

export default App
