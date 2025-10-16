import { useState } from "react"
import "./App.css"
import Button from "./components/Button"
import PageSelector from "./components/PageSelector"

function App() {
  return (
    <>
      <PageSelector pageCount={6} />
      <Button>Done</Button>
    </>
  )
}

export default App
