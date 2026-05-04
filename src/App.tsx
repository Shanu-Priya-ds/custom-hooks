import DebounceSearchDemo from './components/DebounceSearchDemo'
import PaginationDemo from './components/PaginationDemo'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 tracking-tight">
          Custom React Hooks
        </h1>
        <PaginationDemo />
        <DebounceSearchDemo />
      </div>
    </div>
  )
}

export default App
