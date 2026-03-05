import DefaultLayouts from "./layouts/DefaultLayouts"
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Homepage from "./pages/Homepage"
import Information from "./pages/Information"


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<DefaultLayouts />}>
            <Route path="/" element={<Homepage />} />
            <Route path='food-information' element={<Information />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
