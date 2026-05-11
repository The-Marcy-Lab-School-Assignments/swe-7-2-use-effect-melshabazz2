import EntryCard from './EntryCard';

const EntryList = ({ entries, loadEntries }) => {



  return (
    <section>
      <ul id='entry-list'>
        {entries.map((entry) => <EntryCard
          key={entry.entry_id}
          entry={entry}
          loadEntries={loadEntries} />)}
      </ul>
      <h2>Past Entries</h2>
      <ul className="entry-list">

      </ul>
    </section>
  );
};

export default EntryList;
