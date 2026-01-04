import { SequencerProvider } from './contexts/SequencerContext';
import { Sequencer } from './components/Sequencer';
import './App.css';

function App() {
  return (
    <SequencerProvider>
      <Sequencer />
    </SequencerProvider>
  );
}

export default App;
