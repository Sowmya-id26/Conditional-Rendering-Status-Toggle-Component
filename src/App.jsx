import ComponentA from './ComponentA';
import ComponentB from './ComponentB';
// import './App.css'
import { useState } from 'react';
function App(){
  const [Status, setStatus]=useState('flase');
  return(
    <>
      <button onClick={()=> setStatus(!Status)}>
        Toggle
      </button>
      {Status ? <ComponentA/> : <ComponentB/>}
    </>
  );
}
  
export default App;
