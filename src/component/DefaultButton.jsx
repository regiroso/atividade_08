export default function DefaultButton({ label, onClick }) {
  return (
    <button onClick={onClick} 
    style={{ padding: '10px 20px',
            cursor: 'pointer',
            borderRadius: '10px',
            marginTop: '20px' }}>
    {label}
    </button>
  );
}