import logo from './logo.svg';
import './App.css';
import Hello from './components/Hello';
import Answer from './components/Answer';
function App() {
  let info = [
    {
      name: "Ritesh",
      place: "India",
      infox: {
        a: 1, b: 2,
      },
    },
  ];
  return (
    <div className="App">
      <Hello></Hello>
      {info.map((user) => (
        <div key={user.name}>
          <Answer {...user} />
        </div>
      ))}
      <Answer name="Amit" place="USA" />
      <Answer name="Parkash" place="UK" />
    </div>
  );
}

export default App;
