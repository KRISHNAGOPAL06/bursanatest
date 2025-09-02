// src/App.js
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";

function App() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        // Reference to /users/demo-user/item
        const itemsRef = collection(db, "users", "demo-user", "item");
        const querySnapshot = await getDocs(itemsRef);

        // Map documents into an array
        const data = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));

        setItems(data);
      } catch (error) {
        console.error("Error fetching items: ", error);
      }
    };

    fetchItems();
  }, []);

  return (
    <div>
      <h1>Items List</h1>
      <ul>
        {items.map(item => (
          <li key={item.id}>
            {item.id} → {JSON.stringify(item)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
