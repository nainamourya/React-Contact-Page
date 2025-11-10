import "./index.css";
import Navigation from "./components/Navigation";
import ContactHeader from "./components/ContactHeader/ContactHeader";
import ContactForm from "./components/ContactForm/ContactForm";


function App() {
  return (
    <div className="items-center justify-between p-4 bg-white w-3/4 mx-auto mt-4 rounded-lg shadow-md">
      <Navigation />
      <ContactHeader />
      <ContactForm />
    </div>
  );
}

export default App;
