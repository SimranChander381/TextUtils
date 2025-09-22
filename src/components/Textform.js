import React,{useState} from 'react'

export default function Textform(props) {
  const handleUpclick=()=> { 
    let newtext = text.toUpperCase(); 
    setText(newtext);
     props.showAlert("Your text has been converted to upper case!" , "success"); }
  const handlelowclick=()=> { 
    let newtext=text.toLowerCase(); 
    setText(newtext);
     props.showAlert("Your text has been converted to lower case!" , "success"); }
  const handleclear=()=> { 
    setText('');
     props.showAlert("Your text has been cleared!" , "success"); }
  const handleExtraSpaces = ()=> {
    let newText = text.split(/[ ]+/).join(" ");
     setText(newText);
      props.showAlert("Extra spaces removed!" , "success"); }
  const handleCapitalizeClick = ()=> {
    let newText = text.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(" "); setText(newText); props.showAlert("The first letter is capitalized!" , "success"); }
  const handleOnChange=(event)=> { setText(event.target.value); }
  const [text, setText] = useState('');

  // Button classes based on theme
  const getBtnClass = () => {
  if(props.theme==="green") return "btn btn-success mx-2";
  if(props.theme==="brown") return "btn btn-warning mx-2";
  if(props.theme==="blue") return "btn btn-primary mx-2";
  if(props.theme==="dark") return "btn btn-secondary mx-2";
  return "btn mx-2 border border-dark"; // add border for default light buttons
}
 // default light: transparent bg + black text
  

  // Textarea background based on theme
  const textareaBg = () => {
    if(props.theme==="dark") return "#495057";
    if(props.theme==="green") return "#d4edda";
    if(props.theme==="brown") return "#f5e5d3";
    if(props.theme==="blue") return "#cce5ff";
    return "white"; // default light
  }

  // Textarea color based on theme
// Textarea color based on theme
// Textarea color based on theme
const textareaColor = () => {
  if(props.theme==="dark") return "white"; // text white in dark mode
  if(props.theme==="green" || props.theme==="brown" || props.theme==="blue") return "black"; // colored modes
  return "black"; // default light
}



  return (
    <>
      <div className='container' style={{color: props.mode==='dark' ? 'white' : 'black'}}>
        <div className="mb-3">
          <label htmlFor="mybox" className="form-label"><h1>{props.heading}</h1></label>
          <textarea 
            className="form-control" 
            value={text} 
            onChange={handleOnChange} 
            style={{backgroundColor: textareaBg(), color: textareaColor()}}
            id="mybox" 
            rows="10">
          </textarea>
        </div>

        <button className={getBtnClass()} onClick={handleUpclick}>Convert to uppercase</button>
        <button className={getBtnClass()} onClick={handlelowclick}>Convert to lowercase</button>
        <button className={getBtnClass()} onClick={handleclear}>Clear text</button>
        <button className={getBtnClass()} onClick={handleExtraSpaces}>Remove Extra Spaces</button>
        <button className={getBtnClass()} onClick={handleCapitalizeClick}>Capitalize Words</button>
      </div>

      <div className="container my-3" style={{color: props.mode==='dark' ? 'white' : 'black'}}>
        <h2>Your text summary</h2>
        <p>{text.split(/\s+/).filter(word => word.length!==0).length} Words and {text.length} Characters</p>
        <p>{0.008*text.split(" ").filter(word => word.length!==0).length} Minutes Read</p>
        <h2>Preview</h2>
        <p>{text.length>0?text:"ENTER SOMETHING IN THE TEXTBOX ABOVE TO PREVIEW"}</p>
      </div>
    </>
  )
}
