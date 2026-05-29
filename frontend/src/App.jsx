import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePaje.jsx'
import LoginPage from './pages/LoginPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import TransactionPage from './pages/TransactionPage.jsx'
import NotFound from './pages/NotFoundPage.jsx'
import Header from './components/ui/Header'

function App() {
  const authUser = true; // Replace with actual authentication logic
	return (
		<>
      {authUser && <Header />}
			<Routes>
				<Route path='/' element={<HomePage />} />
				<Route path='/login' element={<LoginPage />} />
				<Route path='/signup' element={<SignUpPage />} />
				<Route path='/transaction/:id' element={<TransactionPage />} />
				<Route path='*' element={<NotFound />} />
			</Routes>
		</>
	);
}
export default App;