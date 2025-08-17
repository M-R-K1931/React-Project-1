import React, { useState,useEffect } from 'react';
import { generateLetterText } from "./Application";

export default function Textform(props) {

    // console.log(  generateLetterText({
    //     name: "props.name",
    //     date: "props.date",
    //     subject: "props.subject",
    //     cause: "props.cause",
    //     startDate: "props.startDate",
    //     endDate: "props.endDate",
    //   }));

   
    const [originalLetter, setOriginalLetter] = useState("");
    const [text, setText] = useState("");
    
    useEffect(() => {
        if (props.name && props.date && props.subject && props.cause && props.startDate && props.endDate) {
          const newLetter = generateLetterText({
            name: props.name,
            date: props.date,
            subject: props.subject,
            cause: props.cause,
            startDate: props.startDate,
            endDate: props.endDate,
          });
           setText(newLetter);
           setOriginalLetter(newLetter);
        } 
        else {
          setText("");
        }
    }, [props.name, props.date, props.subject, props.cause, props.startDate, props.endDate]);

    const handlerOnChange = (e) => {
        setText(e.target.value);
    }

    const [isUpper, setIsUpper] = useState(false);
    const handlerCase = () => {
        if (!isUpper) {
            setText(text.toUpperCase());
            setIsUpper(true);
            props.showAlert("Text is converted into Uppercase", "warning");
        } else {
            setText(text.toLowerCase());
            setIsUpper(false);
            props.showAlert("Text is converted into lowercase", "succes");
        }
    };

    const handlerClear = () => {
        setText("");
        props.showAlert("Text is Redy to clear", 'danger');

    };
    // Download letter as text file
    const downloadLetter = () => {
        const element = document.createElement("a");
        const file = new Blob([text], { type: "text/plain" });
        element.href = URL.createObjectURL(file);
        element.download = "leave-application.txt";

        element.click();
        props.showAlert("Text Start to Download", "secondary");

    };

    // Print letter
    const printLetter = () => {
        const printWindow = window.open("", "", "height=600,width=800");
        printWindow.document.write(
            "<pre style='font-family: monospace; white-space: pre-wrap;'>" +
            text +
            "</pre>"
        );
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
        printWindow.close();
    };

    const handleCopy = () => {
        var prom = document.getElementById("mBox");
        prom.select();
        navigator.clipboard.writeText(prom.value);
        props.showAlert("Text is Ready for Copy", 'info');

    }
    const RemoveEtraSpace = () => {
       
        let newText = text
            .replace(/ {2,}/g, " ")   // collapse multiple spaces
            .replace(/\n{2,}/g, "\n") // collapse multiple newlines
            .trim();                  // remove leading/trailing spaces/newlines

        setText(newText);
        
    };
    const speak = () => {
        let mesg = new SpeechSynthesisUtterance();
        mesg.text = text;
        window.speechSynthesis.speak(mesg);
    }
    const resetForm=()=>{
        setText(originalLetter);
    }

    const commonInputStyles = {
        backgroundColor: props.mode === 'dark' ? '#2d3534' : 'white',
        color: props.mode === 'dark' ? 'white' : 'black',
        caretColor: props.mode === 'dark' ? 'yellow' : 'blue'
    };

    return (
        <>

            <div className="container" style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
               

                <div className="mb-3  mt-4">
                    <label htmlFor="mBox" className="form-label"><h1>Application Is Here</h1></label>

                    <textarea className="form-control" id="mBox" rows="11" value={text} onChange={handlerOnChange} style={{ ...commonInputStyles, caretColor: props.mode === 'dark' ? 'yellow' : 'blue', borderWidth: "3px", borderColor: "violet", borderStyle: "solid", }}></textarea>
                </div>
                <div className=" mt-4">
                    <button disabled={text.length===0} className={`btn btn-${props.btnMode==='primary'? 'success': 'primary'} ms-0 me-2`} onClick={handlerCase}>Convert Text Case</button>
                    <button disabled={text.length===0}  className={`btn btn-${props.btnMode==='danger'? 'primary': 'danger'} me-2`} onClick={handlerClear}>Clear Text</button>

                    <button disabled={text.length===0}  className={`btn btn-${props.btnMode==='success'? 'warning': 'success'} me-2 my-2`} onClick={downloadLetter}>Download Letter</button>
                    <button disabled={text.length===0}  className={`btn btn-${props.btnMode==='primary'? 'danger': 'primary'} me-2 my-2`} onClick={printLetter}>  Print Letter</button>
                    <button disabled={text.length===0}  className={`btn btn-${props.btnMode==='success'? 'dark': 'success'} me-2 my-2`} onClick={handleCopy}>Copy Text</button>
                    <button disabled={text.length===0}  className={`btn btn-${props.btnMode==='danger'? 'light': 'danger'} me-2 my-2`} onClick={RemoveEtraSpace}>RemoveEtraSpace</button>
                    <button disabled={text.length===0} className={`btn btn-${props.btnMode==='success'? 'dark': 'success'} me-2 my-2`} onClick={resetForm}>Reset-Text</button>
                    <button disabled={text.length===0}  onClick={speak} className={`btn btn-${props.btnMode==='warning'? 'info': 'warning'} me-2 my-2`}>Listen </button>

                </div>
            </div>
            <div className='container my-3' style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
                <h2>Your Text Summary</h2>
                <p>{text.trim().split(/[ .,\n]+/).filter(Boolean).length} Words, {text.replace(/\s/g, "").length} Character</p>
                <p>{0.008 * text.split(/[ ,\n]+/).filter(Boolean).length} Minutes read</p>

                <summary><h2>Preview</h2>
                    <details>{text.length > 0 ? text : "Enter Something here"}</details></summary>
            </div>

        </>
    )
}
