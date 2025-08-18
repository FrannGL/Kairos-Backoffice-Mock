import styles from "./styles.module.scss";

interface InputProps {
  value: string | number;
  onChange: (value: string | number | null) => void;
  label: string;
  name?: string;
  type?: "text" | "number";
  disabled?: boolean;
  error?: string;
  touched?: boolean;
}

export const Input = ({
  value,
  onChange,
  label,
  name,
  type = "text",
  disabled = false,
  error,
  touched,
}: InputProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value: inputValue } = e.target;

    if (type === "number") {
      if (inputValue === "" || /^\d*\.?\d*$/.test(inputValue)) {
        const numericValue = inputValue === "" ? null : Number(inputValue);
        onChange(numericValue);
      }
    } else {
      onChange(inputValue);
    }
  };

  return (
    <div className={styles.input}>
      {name && <p className={styles.inputName}>{name}</p>}
      <div
        className={`${styles.inputContainer} ${
          touched && error ? styles.error : ""
        }`}
      >
        <label className={styles.label}>{label}</label>

        <input
          type={type}
          value={value ?? ""}
          onChange={handleChange}
          placeholder={value ? "" : label}
          disabled={disabled}
          className={styles.inputField}
        />

        {value && (
          <span className={styles.clearIcon} onClick={() => onChange(null)}>
            ×
          </span>
        )}
      </div>
      {touched && error && <div className={styles.errorMessage}>{error}</div>}
    </div>
  );
};
