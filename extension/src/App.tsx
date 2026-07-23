function App() {
  const sendMessage = () => {
    chrome.runtime.sendMessage(
      { type: "PING" },
      (response) => {
        if (chrome.runtime.lastError) {
          console.error(chrome.runtime.lastError.message);
          return;
        }

        console.log("Response:", response);
      }
    );
  };

  return <button onClick={sendMessage}>Send Message</button>;
}

export default App;