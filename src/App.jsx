import { Route, Routes } from 'react-router'
import Header from './components/Header'
import Nav from './components/Nav'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import StateEventsPage from './pages/StateEventsPage'
import RefsPage from './pages/RefsPage'
import HooksPage from './pages/HooksPage'
import KeyExamples from './components/KeyExamples'
import './App.css'

function App() {
  return (
    <>
      <Header header="Heading" />
      <Nav />
       {/* It is not  necessary to place main above the Routes*/}
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/state-events" element={<StateEventsPage />} />
          <Route path="/refs" element={<RefsPage />} />
          <Route path="/hooks" element={<HooksPage />} />
          <Route path="/keys" element={<KeyExamples />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
