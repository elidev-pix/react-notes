import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

function Notes() {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const fetchNotes = async () => {
      // Récupérer l'utilisateur connecté
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        console.log("No user signed in. Please sign in to view your notes.");
        return;
      }

      setUser(user);

      // Récupérer les notes de cet utilisateur
      const { data, error } = await supabase
        .from("notes")
        .select("*")
        .eq("user_id", user.id);

      if (error) {
        console.log("Error fetching notes:", error);
      } else {
        setNotes(data);
      }
    };

    fetchNotes();
  }, []);

  if (!user) {
    return <p>Please sign in to view your notes.</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <h1>Mes Notes</h1>

      {notes.map((note) => (
        <div key={note.id} className="bg-white p-4 rounded shadow mb-4">
          <h2 className="text-lg font-semibold">{note.title}</h2>
          <p>{note.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Notes;