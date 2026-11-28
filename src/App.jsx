import Header from './NewHeader.jsx'
import ChartWindow from './ChartWindow.jsx'
import Log from './Log.jsx'
import PlannedMeals from './PlannedMeals.jsx'
import ShoppingList from './ShoppingList.jsx'
import MissingInfo from './MissingInfo.jsx'
import './App.css'


function App() {
  return(
  <>
    <Header/>
    <div className="dashboard">
      <ChartWindow/>
      <div>
        <Log/>
        <div id="sideBySide">
          <PlannedMeals/>
          <ShoppingList/>
        </div>
        <MissingInfo/>
      </div>
    </div>
  </>
  )
}

export default App