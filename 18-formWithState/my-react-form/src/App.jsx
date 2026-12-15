
import './App.css'
import ExpenseForm from "./CustomHook/ExpenseForm";
import IncomeForm from "./CustomHook/IncomeForm";
function App() {
  

  return (
    <div className="flex flex-row gap-3 justify-center items-center min-h-screen ">
      <ExpenseForm/>
      <IncomeForm/>
    </div>
  )
}

export default App
