import CalculateScore from "./Components/CalculateScore";

function App() {
  return (
    <div>
      <CalculateScore
        name="Veeralakshmi"
        school="Student Management Portal"
        total={500}
        goal={5}
      />
    </div>
  );
}

export default App;