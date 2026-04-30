import style from "./Display.module.css";
const Display = ({displayCalval}) => {
  return (
    <>
      <input type="text" className={style.display} value={displayCalval} readOnly></input>
    </>
  );
};
export default Display;
