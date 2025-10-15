import CheckboxItem from "./CheckboxItem"

interface PageSelectorProps {
  pageCount: number;
}

// SCAFFOLDING, NOT FUNCTIONAL
const PageSelector = ({ pageCount }: PageSelectorProps) => {
  return (
    <div>
      <div>
        <CheckboxItem label="All pages" checked={false} onChange={() => {}} />
      </div>
      ---
      <div>
        {Array.from({ length: pageCount }, (_, i) => i + 1).map((page) => (
          <CheckboxItem
            key={page}
            label={`Page ${page}`}
            checked={false}
            onChange={() => {}}
          />
        ))}
      </div>
      ---
    </div>
  )
}

export default PageSelector
