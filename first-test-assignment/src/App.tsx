import { useState } from "react"
import "./App.css"
import Button from "./components/Button"
import PageSelector from "./components/PageSelector"

function App() {
  return (
    <>
      <div className="container">
        <div className="card">
          <PageSelector pageCount={6} />
          <Button>Done</Button>
        </div>
      </div>
    </>
  )
}

export default App
