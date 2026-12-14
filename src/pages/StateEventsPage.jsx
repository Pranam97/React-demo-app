import { useState } from 'react'
import ModeToggler from '../components/ModeToggler'
import Restaurant from '../components/Restraurant'
import InputText from '../components/InputText'
import ControlledForm from '../components/ControlledForm'
import UncontrolledForm from '../components/UncontrolledForm'

function StateEventsPage() {
  const [word, setWord] = useState('Shetty Lunch Home');

  function handleClick() {
    if (word == 'Shetty Lunch Home')
      setWord('Machali');
    else
      setWord('Shetty Lunch Home');
  }

  return (
    <>
      <ModeToggler />
      <Restaurant name={word} />
      <button className="restrauButton" onClick={handleClick}>Switch Restaurant</button>
      <InputText />
      <ControlledForm />
      <UncontrolledForm />
    </>
  )
}

export default StateEventsPage
