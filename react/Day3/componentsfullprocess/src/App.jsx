
import Cards from "./components/cards"

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center gap-6">

      {/* Student Details */}
      <Cards title="Student Details">
        <p>Name: Deepak</p>
        <p>Course: BCA</p>
      </Cards>

      {/* Class Timing */}
      <Cards title="Class Timing">
        <p>12 PM to 2 PM</p>
      </Cards>

    </div>
  )
}

export default App
