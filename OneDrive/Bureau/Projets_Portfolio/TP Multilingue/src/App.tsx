import './App.css';
import Header from './component/Header';
import Content from './component/Content';
import Footer from './component/Footer';
import LanguageSelector from './component/LanguageSelector';

function App() {
  return (
    <div className="App">
      <LanguageSelector />
      <Header />
      <Content />
      <Footer />
    </div>
  );
}

export default App;