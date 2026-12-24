import { Globe } from './features/globe'
import { LanguageSwitcher } from './features/language'
import { usePins } from './features/pins'
import './App.css'

function App() {
  const { pins, addPin } = usePins()

  return (
    <>
      <header className="header">
        <h1>World Pin</h1>
        <LanguageSwitcher />
      </header>
      <main className="main">
        <Globe pins={pins} onPositionDoubleClick={addPin} />
      </main>
    </>
  )
}

export default App
