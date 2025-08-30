import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("");

  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("converted to Uppercase","success")
  };

  const handleLoClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("converted to Lowercase","success")
  };

  const handleclearClick = () => {
    let newText = " ";
    setText(newText);
     props.showAlert("Text cleared","success")
  };
  const handlecopyClick = () => {
    var text = document.getElementById("mybox");
    text.select();
    navigator.clipboard.writeText(text.value);
    props.showAlert("Text copied","success")
  };

  const HandleExtraSpace = () => {
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "));
    props.showAlert("Extra space Removed","success")
  };

  const handleOnChange = (e) => {
    setText(e.target.value);
  };

  return (
    <>
      <div
        className="container"
        style={{color: props.mode === "dark" ? "white" : "black" }}
      >
        <h1>{props.heading}</h1>
        <textarea
          className="form-control mb-3"
          value={text}
          onChange={handleOnChange}
          style={{ backgroundColor: props.mode === "dark" ? "grey" : "white" ,color: props.mode === "dark" ? "white":"black"}}
          id="mybox"
          rows={8}
        ></textarea>

        <button className="btn btn-primary mx-1" onClick={handleUpClick}>
          Convert to Upper Case
        </button>

        <button className="btn btn-primary mx-1" onClick={handleLoClick}>
          Convert to Lower Case
        </button>

        <button className="btn btn-primary mx-1" onClick={handleclearClick}>
          clear text
        </button>

        <button className="btn btn-primary mx-1" onClick={handlecopyClick}>
          Copy text
        </button>

        <button className="btn btn-primary mx-1" onClick={HandleExtraSpace}>
          clear space
        </button>
      </div>

      <br />

      <div className="container" style={{color: props.mode === "dark" ? "white" : "black" }}>
        <h2>Your text summary</h2>
        <p>
          {text.split(/\s+/).filter((word) => word.length !== 0).length} words,{" "}
          {text.length} characters
        </p>
        <p>
          {(
            0.008 * text.split(/\s+/).filter((word) => word.length !== 0).length
          ).toFixed(2)}{" "}
          minutes to read
        </p>
      </div>

      <div className="container" style={{color: props.mode === "dark" ? "white" : "black" }}>
        <h2>Preview</h2>
        <p>{text.length>0?text:"Enter something above in the text box to preview it here"}</p>
      </div>
    </>
  );
}
