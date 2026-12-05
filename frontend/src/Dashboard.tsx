
import { useState, useEffect, useCallback  } from "react";
import './Dashboard.css'

interface Calculation {
  id: number;
  num1: number;
  num2: number;
  operator: string;
  result: number;
  createdAt: string;
}


function Dashboard() {
  const [num1, setNum1] = useState<string>("");
  const [num2, setNum2] = useState<string>("");
  const [operator, setOperator] = useState<string>("+");
  const [result, setResult] = useState<number | string>("");
// to check it is calculated or not
  const [isCalculated, setIsCalculated] = useState(false);
  const [history, setHistory] = useState<Calculation[]>([]);

  const handleCalculate = () => {
    const number1 = Number(num1);
    const number2 = Number(num2);

    if (num1.trim() === "" || num2.trim() === "") {
      alert("Please enter both numbers!");
      return;
    }

    let answer: number;

    switch (operator) {
      case "+":
        answer = number1 + number2;
        break;

      case "-":
        answer = number1 - number2;
        break;

      case "*":
        answer = number1 * number2;
        break;

      case "%":
        if (number2 === 0) {
          alert("Cannot divide by zero!");
          return;
        }
        answer = number1 % number2;
        break;

      default:
        return;
    }

    setResult(Number(answer.toFixed(2)));
    setIsCalculated(true);

     }; 


const handleSave = async () => {
  if (!isCalculated || result === "") {
    alert("Please calculate first!");
    return;
  }

  try {
    const response = await fetch(
      "http://192.168.100.16:3000/calculations",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          num1: Number(num1),
          num2: Number(num2),
          operator: operator,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to save calculation");
    }

    const data = await response.json();

    alert("Saved successfully!");
    await fetchHistory();
    console.log("Saved data:", data);

  } catch (error) {
    console.error("Save error:", error);
    alert("Cannot save data!");
  }
};

// for history

const fetchHistory = useCallback(async () => {
  try {
    const response = await fetch(
      "http://192.168.100.16:3000/calculations"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch history");
    }

    const data: Calculation[] = await response.json();

    setHistory(data);
  } catch (error) {
    console.error("History error:", error);
  }
}, []);

// when we open Dashboard, this is retrieve the last 10 datas
  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);


  return (
    <div >
      <div >
        <h2>Calculator</h2>
        

        <label>Num_1</label>
        <input
          type="number"
          step="any"
          placeholder="Enter first number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />

        
        <select
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
        >
          <option value="+">+</option>
          <option value="-">-</option>
          <option value="*">*</option>
          <option value="%">%</option>
        </select>

        <label>Num_2</label>
        <input
          type="number"
          step="any"
          placeholder="Enter second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />

        <div >
  <button onClick={handleCalculate}>
    Calculate
  </button>

  <button
    onClick={handleSave}
    disabled={!isCalculated}
  >
    Save
  </button>
</div>

        <div>
          <h3>Result</h3>
          <h2>{result === "" ? "0" : result}</h2>
        </div>

    {/* for history   */}
<div className="history-container">
  <h2>Calculation History</h2>
  

  <table >
    

    <tbody>
      {history.length > 0 ? (
        history.map((item) => (
          <tr key={item.id}>
            
            <td>{item.num1}</td>
            <td>{item.operator}</td>
            <td>{item.num2}</td>
            <td>=</td>
            <td>{item.result}</td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan={5}>No records found</td>
        </tr>
      )}
    </tbody>
  </table>
</div>


      </div>
    </div>

   


  );
}

export default Dashboard;