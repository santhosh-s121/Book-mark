
import React, { useEffect, useState } from "react";
import Login from "./components/Login";
import Bookmarks from "./components/Bookmarks";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  if (!user) return <Login setUser={setUser} />;

return (
  <div className="app-container">
    <div className="header">
      <h1>Bookmark Manager</h1>
      <button className="logout-button" onClick={() => signOut(auth)}>
        Logout
      </button>
    </div>

    <Bookmarks user={user} />
  </div>
);

}

export default App;
