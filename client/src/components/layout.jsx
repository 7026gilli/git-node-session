
import { Outlet } from 'react-router-dom'
import TemplateDemo from './Nav'
const Layout = () => {
  return (<>
    <TemplateDemo />
    <main style={{ marginTop: "6rem" }}>
      <Outlet></Outlet>
    </main>
  </>
  )
}
export default Layout

