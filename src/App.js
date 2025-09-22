import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import Alert from './components/Alert';
// import About from './components/About'; // not needed if router removed

function App() {
  const [mode, setmode] = useState('light');
  const [alert, setAlert] = useState(null);
  const [theme, changetheme] = useState('light'); // default light

  const showAlert = (message, type) => {
    setAlert({ msg: message, type: type });
    setTimeout(() => setAlert(null), 1500);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setmode('dark');
      document.body.style.backgroundColor = '#6c757d';
      document.body.style.color = 'white';
      showAlert("DARK MODE HAS BEEN ENABLED", "success");
      changetheme("dark");
    } else {
      setmode('light');
      document.body.style.backgroundColor = 'white';
      document.body.style.color = 'black';
      showAlert("LIGHT MODE HAS BEEN ENABLED", "success");
      changetheme("light");
    }
  };

  const GreenMode = () => {
    if (theme === "green") {
      setmode('light');
      document.body.style.backgroundColor = 'white';
      document.body.style.color = '#212529';
      changetheme("light");
      showAlert("Green mode disabled", "success");
    } else {
      setmode('dark');
      document.body.style.backgroundColor = 'green';
      document.body.style.color = 'white';
      changetheme("green");
      showAlert("GREEN MODE HAS BEEN ENABLED", "success");
    }
  };

  const BrownMode = () => {
    if (theme === "brown") {
      setmode('light');
      document.body.style.backgroundColor = 'white';
      document.body.style.color = '#212529';
      changetheme("light");
      showAlert("Brown mode disabled", "success");
    } else {
      setmode('dark');
      document.body.style.backgroundColor = 'brown';
      document.body.style.color = 'white';
      changetheme("brown");
      showAlert("BROWN MODE HAS BEEN ENABLED", "success");
    }
  };

  const BlueMode = () => {
    if (theme === "blue") {
      setmode('light');
      document.body.style.backgroundColor = 'white';
      document.body.style.color = '#212529';
      changetheme("light");
      showAlert("Blue mode disabled", "success");
    } else {
      setmode('dark');
      document.body.style.backgroundColor = 'blue';
      document.body.style.color = 'white';
      changetheme("blue");
      showAlert("BLUE MODE HAS BEEN ENABLED", "success");
    }
  };

  return (
    <>
      <Navbar
        title="TextUtils"
        abouttext="About TextUtils"
        theme={theme}
        mode={mode}
        toggleMode={toggleMode}
        GreenMode={GreenMode}
        BrownMode={BrownMode}
        BlueMode={BlueMode}
      />
      <Alert alert={alert} />
      <div className="container my-3">
        <Textform
          showAlert={showAlert}
          heading="ENTER THE TEXT TO ANALYZE!"
          theme={theme}
          mode={mode}
        />
      </div>
    </>
  );
}

export default App;
