import Calendar from "./components/calendar/Calendar"
import { dateFromYMD } from './utils/dateUtils'

function App() {

  return (
    <>
      <Calendar date={new Date(dateFromYMD(2025, 1, 11))} />
    </>
  )
}

export default App
