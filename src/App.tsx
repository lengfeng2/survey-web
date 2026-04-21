import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import SurveyEditor from './pages/SurveyEditor'
import SurveyFill from './pages/SurveyFill'
import SurveyList from './pages/SurveyList'
import TemplateLibrary from './pages/TemplateLibrary'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/surveys" element={<SurveyList />} />
          <Route path="/surveys/new" element={<SurveyEditor />} />
          <Route path="/surveys/:id/edit" element={<SurveyEditor />} />
          <Route path="/surveys/:id" element={<SurveyFill />} />
          <Route path="/templates" element={<TemplateLibrary />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
