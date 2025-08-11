import React, { useRef, useState } from "react";
import { items } from "../data/items.jsx";

const SearchableList = () => {
  const [q, setQ] = useState("");
  const inputRef = useRef(null);
    

  const filtered = items.filter((it) =>
    it.name.toLowerCase().includes(q.toLowerCase())
  );
  return <>
      <h2>Searchable List</h2>
      <input
        ref={inputRef}
        placeholder="ketik keyword..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <p>Hasil: {filtered.length} / {items.length}</p>
      {filtered.length ? (
        <ul>
          {filtered.map(it => <li key={it.id}>{it.name}</li>)}
        </ul>
      ) : (
        <p>Tidak ada hasil.</p>
      )}
    </>;
};

export default SearchableList;
