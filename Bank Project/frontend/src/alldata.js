// import "./styles.css";
import {useContext,useEffect,useState} from 'react';
import userContext  from "./context"
import axios from 'axios';
// import user from './createaccount';

export default function Alldata (){
	
	
	 let style={
    backgroundImage: "url('https://cdna.artstation.com/p/assets/images/images/039/962/540/large/barath-rbk-money-heist-building.jpg?1627453653')",
    height:'95vh',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    
  
  }

  let style1={
    backgroundColor:"maroon"
  }
 
  const [data,setData]=useState([]);
 const config = {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,PUT,POST,DELETE,PATCH,OPTIONS",
      'Accept': 'application/json',
          'Content-Type': 'application/json',
         
    }
  };
 async function Getall() {
    
    const url = "http://localhost:9000/api/bank/getall";
    axios
      .get(url,config
      )
      
      .then((res) => {
       
        console.log(res.data)
		setData(res.data)
       
      })
      .catch((error) => {
        // if (
        //   error.response &&
        //   error.response.status >= 400 &&
        //   error.response.status <= 500
        // ) 
        console.log(error.response.data);
          // console.log(error)
        })
      // console.log(data);
  }
  useEffect(()=>{
	Getall();
  },[])
  
  

 
	
	return (<>
	<div style={style}>
		<table  style={style1}>
		 <tbody>
			<tr >
		
			<th>Name</th>
			<th>Email</th>
			<th>CurrentBalance</th>
		   </tr>
		
		 {data.map((data,i)=>
		   <tr key={i}>
			 
			 <td>{data.name}</td>
			 <td>{data.emailId}</td>
			 <td>{data.balance}</td>
		   </tr>
		 )}
	  </tbody>
	  </table>
	  </div>
	  </>
	)
}
