import { useReducer } from "react";

type State = {
  currentValue: string;
  accumulator: number | null;
  operation: string | null;
  displayValue: string;
};

type Action =
  | { type: "digit"; payload: string }
  | { type: "operation"; payload: string }
  | { type: "equal" }
  | { type: "reset" };

const initialState: State = {
  currentValue: "",
  accumulator: null,
  operation: null,
  displayValue: "0",
};

const calculate = (a: number, b: number, operation: string): number => {
  switch (operation) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    default:
      return b;
  }
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "digit": {
      const newValue = state.currentValue + action.payload;
      return {
        ...state,
        currentValue: newValue,
        displayValue: newValue,
      };
    }

    case "operation": {
      const current = parseFloat(state.currentValue || "0");

      if (state.accumulator !== null && state.operation !== null) {
        const result = calculate(state.accumulator, current, state.operation);
        return {
          accumulator: result,
          currentValue: "",
          operation: action.payload,
          displayValue: result.toString(),
        };
      }

      return {
        accumulator: current,
        currentValue: "",
        operation: action.payload,
        displayValue: current.toString(),
      };
    }

    case "equal": {
      if (state.operation === null || state.accumulator === null) return state;

      const current = parseFloat(state.currentValue || "0");
      const result = calculate(state.accumulator, current, state.operation);

      return {
        currentValue: result.toString(),
        accumulator: null,
        operation: null,
        displayValue: result.toString(),
      };
    }

    case "reset":
      return initialState;

    default:
      return state;
  }
};

const Calculator = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleDigit = (e: React.MouseEvent<HTMLButtonElement>) => {
    dispatch({ type: "digit", payload: e.currentTarget.value });
  };

  const handleOperation = (e: React.MouseEvent<HTMLButtonElement>) => {
    dispatch({ type: "operation", payload: e.currentTarget.value });
  };

  return (
    <div className="calculator">
      <div className="display">{state.displayValue}</div>

      <div className="buttons">
        {[7, 8, 9, 4, 5, 6, 1, 2, 3, 0].map((n) => (
          <button
            key={n}
            value={n}
            onClick={handleDigit}
            className="btn number"
          >
            {n}
          </button>
        ))}

        {["+", "-", "*"].map((op) => (
          <button
            key={op}
            value={op}
            onClick={handleOperation}
            className="btn operation"
          >
            {op}
          </button>
        ))}

        <button
          onClick={() => dispatch({ type: "equal" })}
          className="btn equal"
        >
          =
        </button>
        <button
          onClick={() => dispatch({ type: "reset" })}
          className="btn reset"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Calculator;
