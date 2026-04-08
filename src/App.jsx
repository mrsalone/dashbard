import { useState } from "react";
import MemberGrid from "./components/MemberGrid";
import AvailabilityChecker from "./components/AvailabilityChecker";
import "./App.css";

function App() {
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <div className="app">
      <header>
        <h1>🌀 MoraSpirit Member Dashboard</h1>
        <p>Select a member and check their availability</p>
      </header>

      <main>
        <section className="left-panel">
          <h2>Members</h2>
          <MemberGrid
            onSelect={setSelectedMember}
            selectedId={selectedMember?.id}
          />
        </section>

        <section className="right-panel">
          {selectedMember ? (
            <AvailabilityChecker member={selectedMember} />
          ) : (
            <div className="placeholder">
              <p>👈 Select a member to check availability</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
