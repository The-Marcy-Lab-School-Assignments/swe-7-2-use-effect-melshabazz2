import { useState, useEffect } from 'react';
import { createEntry, deleteEntry, fetchEntries } from './fetch-helpers';
import EntryList from './components/EntryList';
import EntryForm from './components/EntryForm';

const defaultEntries = [
  { id: 1, title: 'First day of the bootcamp', date: '2025-01-06', mood: '😊', content: 'Met my cohort today. Everyone seems really kind and eager to learn.' },
  { id: 2, title: 'Debugging for hours', date: '2025-01-07', mood: '😠', content: 'Spent three hours hunting a missing semicolon. I will never forget to check the console first again.' },
  { id: 3, title: 'Things are clicking', date: '2025-01-10', mood: '😂', content: 'Array methods finally make sense! map, filter, and reduce are my new best friends.' },
];

const EntryCard = ({ entry, loadEntries }) => {

  //Patch entries
  const handleChange = async (e) => {
    const { error } = await toggleEntry(entry.entry_id, e.target.checked);
    if (error) return console.error(error);

    // Refetch
    await loadEntries();
  }
  // Delete entries
  const handleClick = async (e) => {
    const { error } = await deleteEntry(entry.entry_id);
    if (error) return console.error(error);

    //Refetch
    await loadEntries();
  }

  return (
    <li className='entry-card'>
      <span>{entry.title}</span>
      <div className='entry-card-controls'></div>
    </li>
  )


}



const AddEntry = ({ loadEntries }) => {
  const handleSubmit = async (e) => {
    const form = e.target;
    const title = form.elements.title.value;
    if (!title) return;

    const { error } = await createEntry(title);
    if (error) return console.error(error);

    await loadEntries();

    form.reset();
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="title-input">Entry</label>
      <input type='text' name="title" id='title-input'></input>
      <button>Add</button>
    </form>
  )
}


const App = () => {
  const [entries, setEntries] = useState(defaultEntries);

  const loadEntries = async () => {
    const { data, error } = await fetchEntries();
    if (error) return console.error(error);
    setEntries(data);

  };

  useEffect(() => {
    loadEntries()
  }, [])

  return (
    <main>
      <h1>My Journal</h1>
      <EntryForm loadEntries={loadEntries} />
      <EntryList
        entries={entries}
        loadEntries={loadEntries} />
    </main>
  );
};

export default App;
