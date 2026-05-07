export default function DefaultInput({ placeholder, value, onChange }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{ display: 'block',
              margin: '10px 0',
              padding: '8px',
              textAlign: 'center',
              borderRadius: '10px',
              marginTop: '10px' }}
    />
  );
}