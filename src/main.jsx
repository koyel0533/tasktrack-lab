//map() in js
/*const product=["laptop","mobile","watch"]
const div=product.map((r)=> `<li>${r}</li>`)

console.log(div);

//filter in js
const ages=[22,15,18,25,30,12,117,112]
const cv=ages.filter((s)=>
 s>=18
);
console.log(cv);

//triple equal to operartor
console.log(5==="5"); //false

//tarnery operator
const marks=50
const result=marks>35?"student pass this xm ":"fail"
console.log(result);
//spread operator
const no1=[1,2,3]
const no2=[4,5,6]

console.log(no1.concat(no2));
const spread=[...no1,...no2]
console.log(spread);

//spread operator in object
const user=
{
name:"john",
age:25,
location:"usa"
}
const user1={
  profession:"developer",
  company:"google"

}
const fr={...user,...user1}
console.log(fr);



*/
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import Demo from './components/Demo.jsx'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  //<StrictMode>
  
    <App />
  //</StrictMode>,
)
