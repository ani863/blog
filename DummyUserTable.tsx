import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import {
  fetchDummyUsers,
  setSearch,
  reorderUsers,
} from "../redux/slices/dummyUserSlice";
// import type { DummyUser } from "../redux/slices/dummyUserSlice";

const DummyUserTable: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    data: users,
    loading,
    error,
    search,
  } = useSelector((state: RootState) => state.dummyUsers);

  useEffect(() => {
    dispatch(fetchDummyUsers());
  }, [dispatch]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearch(e.target.value));
  };

  const filteredUsers = users.filter((u) =>
    `${u.firstName} ${u.lastName}`.toLowerCase().includes(search.toLowerCase())
  );

  // Simple drag & drop (manual version)
  const onDragStart = (
    e: React.DragEvent<HTMLTableRowElement>,
    index: number
  ) => {
    e.dataTransfer.setData("rowIndex", index.toString());
  };

  const onDrop = (
    e: React.DragEvent<HTMLTableRowElement>,
    dropIndex: number
  ) => {
    const dragIndex = parseInt(e.dataTransfer.getData("rowIndex"), 10);
    const updated = [...filteredUsers];
    const [dragged] = updated.splice(dragIndex, 1);
    updated.splice(dropIndex, 0, dragged);
    dispatch(reorderUsers(updated));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Advanced Users (DummyJSON)</h2>
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={handleSearchChange}
        style={{ padding: "8px", marginBottom: "10px", width: "250px" }}
      />

      {loading && <p>Loading users...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && filteredUsers.length > 0 && (
        <table border={1} cellPadding={8} cellSpacing={0}>
          <thead>
            <tr style={{ backgroundColor: "#f2f2f2" }}>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, index) => (
              <tr
                key={user.id}
                draggable
                onDragStart={(e) => onDragStart(e, index)}
                onDrop={(e) => onDrop(e, index)}
                onDragOver={(e) => e.preventDefault()}
              >
                <td>{user.firstName}</td>
                <td>{user.lastName}</td>
                <td>{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DummyUserTable;
