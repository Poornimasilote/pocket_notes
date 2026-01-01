import { useState } from "react";
import emptyImage from "../../../src/assests/image.png";


const NotesPanel = ({
    activeGroup,
    addNote,
    setActiveGroupId,
}) => {
    const [noteText, setNoteText] = useState("");

    if (!activeGroup) {
        return (
            <main className="notes-panel">
                <div className="empty-state">
                    <img
                        src={emptyImage}
                        alt="Pocket Notes Illustration"
                        className="empty-image"
                    />
                    <h1>Pocket Notes</h1>
                    <p>
                        Send and receive messages without keeping your phone online.
                    </p>
                    <p>Use Pocket Notes on up to 4 linked devices and 1 mobile phone</p>
                    <small>end-to-end encrypted</small>
                </div>
            </main>
        );
    }

    const handleSave = () => {
        if (!noteText.trim()) return;

        addNote(activeGroup.id, noteText);
        setNoteText("");
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSave();
        }
    };

    return (
        <main className="notes-panel">
            <div className="notes-container">

                {/* Header */}
                <div className="notes-header">
                    <button
                        className="back-btn"
                        onClick={() => setActiveGroupId(null)}
                    >
                        ←
                    </button>

                    <div
                        className="group-avatar"
                        style={{ backgroundColor: activeGroup.color }}
                    >
                        {activeGroup.initials}
                    </div>

                    <h3>{activeGroup.name}</h3>
                </div>


                {/* Notes List */}
                <div className="notes-list">
                    {activeGroup.notes.map((note) => (
                        <div key={note.id} className="note-card">
                            <p className="note-text">{note.text}</p>

                            <div className="note-meta">
                                <span>{note.createdAt}</span>
                            </div>
                        </div>

                    ))}
                </div>

                {/* Input */}
                <div className="notes-input">
                    <textarea
                        placeholder="Enter your text here..."
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <button
                        className={`send-btn ${noteText.trim() ? "active" : ""
                            }`}
                        onClick={handleSave}
                    >
                        ➤
                    </button>
                </div>

            </div>
        </main>
    );
};

export default NotesPanel;
