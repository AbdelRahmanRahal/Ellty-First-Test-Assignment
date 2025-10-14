import { useState } from "react"
import "./App.css"
import Button from "./components/Button"
import CheckboxItem from "./components/CheckboxItem"

function App() {
  // I'LL SET IT THIS WAY TEMPORARILY TILL I FINISH STYLING
  const [pages, setPages] = useState([
    { label: "All pages", checked: false },
    { label: "Page 1", checked: true },
    { label: "Page 2", checked: false },
    { label: "Page 3", checked: true },
    { label: "Page 4", checked: false },
  ])

  const handleChange = (index: number, checked: boolean) => {
    const newPages = [...pages]

    // If the "All pages" checkbox changes
    if (index === 0) {
      newPages.forEach((p, i) => (newPages[i].checked = checked))
    } else {
      newPages[index].checked = checked

      // Update "All pages" if all others are checked
      const allChecked = newPages.slice(1).every((p) => p.checked)
      newPages[0].checked = allChecked
    }

    setPages(newPages)
  }

  return (
    <div className="container">
      <div className="card">
        {pages.map((page, i) => (
          <CheckboxItem
            key={page.label}
            label={page.label}
            checked={page.checked}
            onChange={(checked) => handleChange(i, checked)}
          />
        ))}
        <Button>Done</Button>
      </div>
    </div>
  )
}

export default App
