import style from "./Buttons.module.css";
const Buttons = ({ onButtonClick }) => {
  const buttonNames = [
    "1",
    "2",
    "C",
    "3",
    "4",
    "+",
    "5",
    "6",
    "-",
    "7",
    "8",
    "x",
    "9",
    "0",
    "/",
    "00",
    "=",
    ".",
  ];
  return (
    <div className={style.buttonContainer}>
      {buttonNames.map((buttonName) => (
        <button
          key={buttonName}
          className={style.buttonStlye}
          onClick={() => onButtonClick(buttonName)}
        >
          {buttonName}
        </button>
      ))}
    </div>
  );
};
export default Buttons;
