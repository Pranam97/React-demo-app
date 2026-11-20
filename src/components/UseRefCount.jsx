import { useRef } from "react";

function ClickTracker() {
  const clicks = useRef(0);

  function handleClick() {
    clicks.current += 1;
    console.log(clicks.current);
  }

  return <button onClick={handleClick}>Click me</button>;
}

export default ClickTracker;