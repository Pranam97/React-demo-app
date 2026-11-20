import { useRef } from "react";

export default function TextInputWithFocusButton() {
  const inputEl = useRef(null);
  function handleClick() {
    inputEl.current.focus();
  }
  return (
    <>
      <input ref={inputEl} type="text" />
      <button onClick={handleClick}>Focus the input</button>
    </>
  );
}