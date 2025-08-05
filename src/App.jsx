
import React,{useState,useEffect,useRef} from 'react';


const sampleTexts= [
  "The quick brown fox jumps over the lazy dog . There lived a very cunning fox who always wanted to cheat and deceive others with his clever plans. One day he spotted a doe and tried to catch her with the help of a mouse and a leopard. But he secretly had a plan to cheat them. So, they all made a plan and caught the doe.",

];
function TypingTest(){
   
  const [text,setText] =useState('');
  const [userInput,setUserInput]=useState('');
  const [started,setStarted]=useState(false);
  const [timeLeft,setTimeLeft]=useState(60);
  const [wpm,setWpm]=useState(false);
  const [accuracy,setAccuracy]=useState(false);
  const timeRef=useRef(null);

   useEffect (()=>{

    setText(sampleTexts[Math.floor(Math.random()*sampleTexts.length)])
    
   },[])

 
useEffect(() => {
  let interval = null;

  if (started && timeLeft > 0) {
    interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
  } else if (timeLeft === 0 && started) {
    calculateResults();
    setStarted(false); // <-- IMPORTANT: Stop the timer logic from rerunning
  }

  return () => clearInterval(interval);
}, [started, timeLeft]);

 
 
 const startTest = ()=>{

  setStarted(true);
  setUserInput('');
  setTimeLeft(60);
  setWpm(0);
  setAccuracy(0);
      
 };


 const handleInputChange = (e )=>{
if ( !started )
  return;

setUserInput(e.target.value)

 }

 const calculateResults= ()=>{
const wordsTyped = userInput.trim().split(/\s+/).length;
const correctChars = userInput.split('').filter((char,i)=>char ===text[i]).length;
const totalChars= userInput.length;

setWpm(wordsTyped);
setAccuracy(totalChars>0 ? Math.round((correctChars/totalChars)*100):0);
 };
 
 
  return(
     <div style={{border:"2px solid grey",width:"100%",height:"700px",}}>

      <h1 style={{border:"1px solid green",textAlign:"center",backgroundColor:"rgb(245, 147, 91)",padding:'2px',margin:"0px"}}>
        Typing Test Check 
      </h1>

  
<p className="text-gray-700">{text}</p>
     
      <span style={{fontSize:"30px",padding:"3px",paddingTop:"5px"}}>
            Time left:{timeLeft}
       </span>


<textarea
      style={{ width: '95%',
        height: '40%',
        resize: 'none', 
        fontSize: '20px',
        padding: '15px',
        color: 'white',
        background: 'black'
        
      }}
       type="text"
       rows={16}
        cols={130}
       placeholder="Start typing here after clicking Start Test......"
       value={userInput}
       onChange={handleInputChange}
       disabled={!started|| timeLeft===0}
    
     />



    

    <button onClick={startTest} style={{marginLeft:'10px',marginTop:"15px",fontSize:"30px",borderRadius:"4px",backgroundColor:"rgb(250, 23, 163)",color:"white"}}>
    {started ? 'Restart' : 'Start'}
    
    </button>

   {timeLeft === 0 && (
  <div className="text-center">
    <p style={{
      marginLeft: '10px',
      background: "green",
      width: "100px",
      height: "30px",
      border: "1px solid red",
      borderRadius: "4px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>
      WPM: <strong style={{ marginLeft: '5px' }}>{wpm}</strong>
    </p>
    <p style={{
      marginLeft: '10px',
      background: "green",
      width: "140px",
      height: "30px",
      border: "1px solid red",
      borderRadius: "4px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>
      Accuracy: <strong style={{ marginLeft: '5px' }}>{accuracy}%</strong>
    </p>
  </div>
)}
``







    </div>
  )
}
export default TypingTest;