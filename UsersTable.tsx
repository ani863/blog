import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from './redux/store';
import { fetchUsers } from './redux/slices/userSlice';
import DownloadCSVButton from './DownloadButton';

const UserTable: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data: users, loading, error } = useSelector(
    (state: RootState) => state.placeholderUsers
  );

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Basic Users (JSONPlaceholder)</h2>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && users.length > 0 && (
        <>
          <DownloadCSVButton users={users} />
          <table border={1} cellPadding={8} cellSpacing={0}>
            <thead>
              <tr style={{ backgroundColor: '#f2f2f2' }}>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

export default UserTable;
