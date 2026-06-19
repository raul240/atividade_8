function DefaultInput({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Digite seu nome"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default DefaultInput;