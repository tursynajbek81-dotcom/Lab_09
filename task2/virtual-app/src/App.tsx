import { VirtualList } from './components/VirtualList'
import { RegularList } from './components/RegularList'
import './App.css'

function App() {
  console.log("App render");
  return (
    <div className="app">
      <h1>Virtualization Demo</h1>
      <div>
        <h2>Virtual List (10,000 items)</h2>
        <VirtualList />
      </div>
      <div>
        <h2>Regular List (1,000 items for demo)</h2>
        <RegularList itemCount={1000} />
      </div>
    </div>
  )
}

export default App
