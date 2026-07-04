import styles from "./QuantityStepper.module.scss";

interface QuantityStepperProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  min?: number;
}

const QuantityStepper = ({ quantity, onIncrease, onDecrease, min = 1 }: QuantityStepperProps) => {
  return (
    <div className={styles.stepper}>
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={quantity <= min}
        onClick={onDecrease}
      >
        −
      </button>
      <span>{quantity}</span>
      <button type="button" aria-label="Increase quantity" onClick={onIncrease}>
        +
      </button>
    </div>
  );
};

export default QuantityStepper;
