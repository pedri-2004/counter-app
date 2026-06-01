import React, { useState} from 'react';

const App = () => {
  const [num,setNum]=useState(0)
  function incrementNum (){
    setNum(num+1)
  }
  function decreseNum (){
    setNum(num-1)
  }
  function jump5Num(){
    setNum(num+5)
  }
  
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={incrementNum}>increse</button>
      <button onClick={decreseNum}>decrese</button>
      <button OnClick={jump5Num}>increse5Num</button>
      
    </div>
  );
}

export default App;
