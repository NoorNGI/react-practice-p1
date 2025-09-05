import { useState } from 'react'
import AppLayout from './ui/AppLayout'
import Home from './ui/Home'
import Menu from './components/Menu'
import Error from './ui/Error'

// Sample menu data for demonstration
const sampleMenu = [
  {
    id: 1,
    name: "Margherita",
    unitPrice: 12,
    ingredients: ["tomato", "mozzarella", "basil"],
    soldOut: false,
    imageUrl: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=200&h=200&fit=crop"
  },
  {
    id: 2,
    name: "Pepperoni",
    unitPrice: 15,
    ingredients: ["tomato", "mozzarella", "pepperoni"],
    soldOut: false,
    imageUrl: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=200&h=200&fit=crop"
  },
  {
    id: 3,
    name: "Quattro Stagioni",
    unitPrice: 18,
    ingredients: ["tomato", "mozzarella", "ham", "mushrooms", "artichokes", "olives"],
    soldOut: true,
    imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&h=200&fit=crop"
  }
]

function App() {
  const [currentView, setCurrentView] = useState('home')
  const [username, setUsername] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleHomeSubmit = (e) => {
    e.preventDefault()
    if (username) {
      setCurrentView('menu')
    }
  }

  const handleLogoClick = () => {
    setCurrentView('home')
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    // Search functionality would go here
  }

  const handleUsernameClick = () => {
    // Username functionality would go here
  }

  const handleGoBack = () => {
    setCurrentView('home')
  }

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return (
          <Home 
            onSubmit={handleHomeSubmit}
            username={username}
            onUsernameChange={setUsername}
          />
        )
      case 'menu':
        return <Menu menu={sampleMenu} />
      case 'error':
        return <Error error={{ message: "Sample error message" }} onGoBack={handleGoBack} />
      default:
        return (
          <Home 
            onSubmit={handleHomeSubmit}
            username={username}
            onUsernameChange={setUsername}
          />
        )
    }
  }

  return (
    <AppLayout 
      isLoading={isLoading}
      onLogoClick={handleLogoClick}
      onSearchSubmit={handleSearchSubmit}
      onUsernameClick={handleUsernameClick}
    >
      {renderContent()}
    </AppLayout>
  )
}

export default App
