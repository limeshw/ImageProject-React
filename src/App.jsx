import axios from 'axios';
import { useEffect, useState } from 'react'
import Card from './components/Card';

const App = () => {

  const [userData, setUserData] = useState([]);
  const [idx, setIdx] = useState(1)

  const changePage = (e) => {
    const innerVal = e.target.innerText;

    if(innerVal == "Prev"){
      if(idx > 1){
        setUserData([]);
        setIdx(idx-1);
      }
    }
    else {
      setUserData([]);
      setIdx(idx+1);
    }

    console.log(idx);
  }

  const fetchImage = async() => {
    const {data}  = await axios.get(`https://picsum.photos/v2/list?page=${idx}&limit=21`);
    
    setUserData(data);
    console.log(userData);
    
  }

  //this is the exchange of the button tag which is commented below
  useEffect(() => {
    fetchImage();
  },[idx])

  
 

  let printInfo = <h3 className='text-gray-400 text-xs font-semibold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h3>

  if(userData.length > 0){
    printInfo = userData.map(function(elem,idx){
      return <div key={idx} >
        <Card elem={elem}/>
      </div>
    })
  }

  return (
    <div className='flex flex-col justify-between h-screen w-full p-5 overflow-auto bg-black text-white'>
      {/* <button 
      className='py-2 px-5 active:scale-95 font-bold bg-sky-600 rounded w-auto'
      onClick={fetchImage}
      >Get Images
      </button> */} 
      <div className='flex flex-wrap h-full gap-4 p-2 '>
        {printInfo}
      </div>
      <div className='flex justify-center items-center gap-6 p-4 '>
        <button 
        className='bg-amber-500 text-black text-sm px-5 py-2 font-bold rounded cursor-pointer active:scale-95'
        style={{ opacity: idx == 1 ? 0.6  : 1 }}
        onClick={(e) => {
          changePage(e)
        }}
        >Prev</button>
        
        <h1 className='font-semibold text-sm'>Page {idx}</h1>

        <button 
        className='bg-amber-500 text-black text-sm px-5 py-2 font-bold rounded cursor-pointer active:scale-95'
        onClick={(e) => {
          changePage(e)
        }}
        >Next</button>
      </div>
    </div>
  )
}

export default App