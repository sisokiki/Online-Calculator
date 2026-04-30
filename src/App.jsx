import { useState } from "react";
import style from "./App.module.css";
import Display from "./components/Display";
import Buttons from "./components/Buttons";
import AppName from "./components/AppName";

function App() {
  const [calVal, setCalVal] = useState("");
  const onButtonClick = (buttonText) => {
    console.log(buttonText);
    if (buttonText === "C") {
      setCalVal("");
    } else if (buttonText === "=") {
      try{
      const sanitizedVal = calVal.replace(/x/g, '*');
      const res = eval(sanitizedVal);
      setCalVal(String(res));
      }catch(error){
        setCalVal("Error");
      }
    } else {
      const newDisplayValue = calVal + buttonText;
      setCalVal(newDisplayValue);
    }
  };

  return (
    <div className={style.calculator}>
      <AppName />
      <Display displayCalval={calVal} />
      <Buttons onButtonClick={onButtonClick} />
    </div>
  );
}

export default App;
