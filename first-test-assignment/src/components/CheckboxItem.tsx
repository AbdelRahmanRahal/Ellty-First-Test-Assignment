import "./CheckboxItem.css"

interface CheckboxItemProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

const CheckboxItem = ({ label, checked, onChange }: CheckboxItemProps) => {
  return (
    <label className="checkbox-item">
      <span>{label}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    </label>
  )
}

export default CheckboxItem
