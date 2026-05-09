import Content from "./components/content"
import Card from "./components/ui/card"


function App() {
  return (
    <div className=" bg-neutral-900"   style={{
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)",
        backgroundSize: "15px 15px",
      }}>
    <Content />
    </div>
  )
}

export default App
