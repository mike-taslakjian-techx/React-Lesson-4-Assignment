import { RouterProvider } from 'react-router'
import './App.css'
import { router } from './router'
import { UserContext } from './Context/UserContext'
import { useState } from 'react';

function App() {
  const [user, setUser] = useState(null);
  return (
    <>
      <UserContext.Provider value={{ user, setUser }}>
        <main>
          <RouterProvider router={router} />
        </main>
      </UserContext.Provider>
    </>
  )
}

export default App;
