import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchData } from './redux/action';

function App() {


  const dispatch = useDispatch();
  const {data,loading,error} = useSelector((state)=>state);

  useEffect(()=>{
    dispatch(fetchData());
  },[dispatch]);


  return (
    <div>
      <h2>Redux Thunk Example</h2>
      {loading && <p>Loading...</p>}
      {error & <p style={{color:'red'}}>Error: {error}</p>}
      {data && (
        <div>
          <h3>{data.title}</h3>
          <p>{data.body}</p>
        </div>
      )}
    </div>
  )
}

export default App
