import React, { useState } from 'react';
import UserTable from './UsersTable';
import DummyUserTable from './dummyUsers/DummyUserTable';

const App: React.FC = () => {
  const [view, setView] = useState<'basic' | 'advanced'>('basic');

  return (
    <div style={{ padding: 20 }}>
      <h1>User Management Dashboard</h1>
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setView('basic')}>Basic (JSONPlaceholder)</button>
        <button onClick={() => setView('advanced')} style={{ marginLeft: 10 }}>
          Advanced (DummyJSON)
        </button>
      </div>

      {view === 'basic' ? <UserTable /> : <DummyUserTable />}
    </div>
  );
};

export default App;
