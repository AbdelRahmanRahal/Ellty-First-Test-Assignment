import { useState } from "react"
import CheckboxItem from "./CheckboxItem"
import "./PageSelector.css"

interface PageSelectorProps {
  pageCount: number
}

const PageSelector = ({ pageCount }: PageSelectorProps) => {
  const [checkedPages, setCheckedPages] = useState<number[]>([])
  const allChecked = checkedPages.length === pageCount

  const handleAllChange = () => {
    if (allChecked) {
      setCheckedPages([])
    } else {
      setCheckedPages(Array.from({ length: pageCount }, (_, i) => i + 1))
    }
  }

  const handlePageChange = (page: number) => {
    setCheckedPages((prev) =>
      prev.includes(page) ? prev.filter((p) => p !== page) : [...prev, page]
    )
  }

  return (
    <div className="page-selector-container">
      <CheckboxItem
        label="All pages"
        checked={allChecked}
        onChange={handleAllChange}
      />
      <hr className="separator" />
      <div className="page-selector">
        {Array.from({ length: pageCount }, (_, i) => i + 1).map((page) => (
          <CheckboxItem
            key={page}
            label={`Page ${page}`}
            checked={checkedPages.includes(page)}
            onChange={() => handlePageChange(page)}
          />
        ))}
      </div>
      <hr className="separator" />
    </div>
  )
}

export default PageSelector
