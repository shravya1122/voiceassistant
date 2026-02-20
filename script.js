let recognition;
let listening = false;

function startListening() {
  if (listening) return;
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.continuous = false;
  recognition.onstart = () => {
    listening = true;
    speak("I am listening");
  };
  recognition.onresult = (event) => {
    const text = event.results[0][0].transcript;
    handleCommand(text);
  };
  recognition.onend = () => {
    listening = false;
  };
  recognition.start();
}
function speak(msg) {
  const speech = new SpeechSynthesisUtterance(msg);
  speech.lang = "en-US";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}

function handleCommand(text) {
    text = text.toLowerCase();

    if (text.includes('open youtube')) {
        window.open('https://www.youtube.com', '_blank');
        speak("Opening YouTube");
    } 
    else if (text.includes('open google')) {
        window.open('https://www.google.com', '_blank');
        speak("Opening Google");
    } 
    else {
        speak("Sorry, I can't understand. Try saying 'open YouTube' or 'open Google'");
    }
}