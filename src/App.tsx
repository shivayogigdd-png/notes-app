import React from 'react';
import logo from './logo.svg';
import './App.css';
import Note from './components/note/Note';
import { Notes } from './data';   


function App() {
  return (
    <div className='App'>
      <h2>Notes Appp</h2>
      <div>
        {
          Notes.map(note =>
            <Note key={note.id} priority={note.priority as 'high' | 'medium' | 'low'} text={note.text} />
          )
        }
      </div>
    </div>    
  );
}

export default App;
