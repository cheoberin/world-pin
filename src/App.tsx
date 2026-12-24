import { Globe } from './features/globe'
import { LanguageSwitcher } from './features/language'
import './App.css'

function App() {
  return (
    <>
      <header className="header">
        <h1>World Pin</h1>
        <LanguageSwitcher />
      </header>
      <main className="main">
        <Globe />
      </main>
    </>
  )
}

export default App
