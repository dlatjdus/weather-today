import ForecastPage from "./pages/ForecastPage"
import RootLayout from "./pages/RootLayout"
import NotFoundPage from "./pages/NotFoundPage"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import OutfitPage from "./pages/OutfitPage"

// 예보, 옷 추천을 navbar에 넣고 누르면 페이지 이동하도록
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout/>,
    errorElement: <NotFoundPage/>,
    children: [
      {
        path: 'forecast',
        element: <ForecastPage/>,
      }, 
      {
        path: 'outfit',
        element: <OutfitPage/>,
      },
    ]
  }
])

function App() {
  return (
    <>
    <RouterProvider router={router}/>
    </>
  )
}

export default App
