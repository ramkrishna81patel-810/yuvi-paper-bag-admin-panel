import logo from './logo.svg';
import './App.css';
import AppRoutes from './components/routes/Routes';
import ToastMessage from './components/toastmessage/ToastMessage';
function App() {
  return (
    <>
      <ToastMessage />
      <AppRoutes />
    </>

  );
}

export default App;
