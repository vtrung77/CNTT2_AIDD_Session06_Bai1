export function displayDate(date) {
  return date.split('-').reverse().join('/');
}

export default function DateField({value, onChange}) {
  return <label className="date-field">
    Ngày: {displayDate(value)}
    <input type="date" aria-label="Ngày" required value={value}
      onClick={event => event.currentTarget.showPicker?.()}
      onChange={event => { if (event.target.value) onChange(event.target.value); }} />
  </label>;
}
