import React, { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
  deleteDoc,
  doc,
} from "firebase/firestore";
import "./Bookmarks.css";


function Bookmarks({ user }) {
  const [bookmarks, setBookmarks] = useState([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "bookmarks"),
      where("uid", "==", user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setBookmarks(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, [user]);


const [errorMsg, setErrorMsg] = useState("");

const addBookmark = async () => {
  if (!title || !url) {
    setErrorMsg("Please fill in both Title and URL!");
    // Hide the message after 3 seconds
    setTimeout(() => setErrorMsg(""), 3000);
    return;
  }

  await addDoc(collection(db, "bookmarks"), {
    title,
    url,
    uid: user.uid,
    createdAt: new Date(),
  });

  setTitle("");
  setUrl("");
};



  const deleteBookmark = async (id) => {
    await deleteDoc(doc(db, "bookmarks", id));
  };

   
return (
  <div className="bookmarks-container">
    <h2>Hello, {user.displayName}</h2>

  {errorMsg && <div className="error-msg">{errorMsg}</div>}
    <div className="input-group">
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <button className="add-button" onClick={addBookmark}>Add</button>
    </div>

    <ul className="bookmarks-list">
      {bookmarks.map((b) => (
        <li key={b.id}>
          <a href={b.url} target="_blank" rel="noopener noreferrer">
            {b.title}
          </a>
          <button className="delete-button" onClick={() => deleteBookmark(b.id)}>Delete</button>
        </li>
      ))}
    </ul>
  </div>



);

  
}


export default Bookmarks;
