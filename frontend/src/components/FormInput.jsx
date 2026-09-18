const FormInput = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  required = false
}) => {
  return (
    <div style={{ marginBottom: '10px' }}>
      <label>
        {label}
        <br />
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
        />
      </label>
    </div>
  );
};

export default FormInput;
