import { useState } from 'react'
import ModeToggler from '../components/ModeToggler'
import Restaurant from '../components/Restraurant'
import InputText from '../components/InputText'
import ControlledForm from '../components/ControlledForm'
import UncontrolledForm from '../components/UncontrolledForm'
import FeedbackForm from '../components/FeedbackForm'
import SignUpForm from '../components/SignUpForm'

function StateEventsPage() {
  const [word, setWord] = useState('Shetty Lunch Home');

  function handleClick() {
    if (word == 'Shetty Lunch Home')
      setWord('Machali');
    else
      setWord('Shetty Lunch Home');
  }

  return (
    <div className="demo-page">
      <section className="demo-card">
        <ModeToggler />
        <Restaurant name={word} />
        <button className="restrauButton" onClick={handleClick}>Switch Restaurant</button>
      </section>
      <section className="demo-card">
        <h2>Text input example</h2>
        <InputText />
      </section>
      <div className="demo-grid">
        <div className="demo-card"><ControlledForm /></div>
        <div className="demo-card"><UncontrolledForm /></div>
      </div>
      <div className="demo-card"><SignUpForm /></div>
      <FeedbackForm />
    </div>
  )
}

export default StateEventsPage
