// src/components/CreateSessionForm.tsx

// Import React so we can define a component
import React, { useState } from "react";
import { createSession } from "../services/sessionsService";


// Temporary Create Session form component (UI only for now)
const CreateSessionForm: React.FC = () => {
  const [description, setDescription] = useState<string>(""); // empty string initially
  // State to store the session duration in minutes
  const [durationMinutes, setDurationMinutes] = useState<number>(30); //default to 30 minutes

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault(); // Prevent page reload

        // Check if geolocation is available in the browser
        if (!navigator.geolocation) {
          console.log("Geolocation is not supported by this browser.");
          return;
        }

        // Request the user's current position (one-time)
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            //  Extract latitude and longitude from the position object
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            const newId = await createSession({
              description,
              durationMinutes,
              latitude,
              longitude,
            });

            console.log("Saved session with id:", newId);


            //Log all session data together
            console.log("Session description:", description);
            console.log("Session duration (minutes):", durationMinutes);
            console.log("Latitude:", latitude);
            console.log("Longitude:", longitude);
            console.log("Saved session with id:", newId);

          },
          (error) => {
            // Handle location failure gracefully
            console.log("Failed to get location:", error.message);
          }
        );
      }}
    >
      {/* Placeholder text to confirm the component renders */}
      <h2>Create Study Session</h2>

      <label>
        Description:
        <input
          type="text" // Text input for session description
          value={description} // Controlled value from React state
          onChange={(event) => {
            // Update state whenever the user types
            setDescription(event.target.value);
          }}
        />
      </label>

      {/* Duration input field */}
      <label>
        Duration (minutes):
        <input
          type="number" //Number input for duration
          value={durationMinutes} // Controlled value from React state
          min={1} // Prevent zero/negative durations in the UI (not real validation yet)
          onChange={(event) => {
            //Convert the input string to a number
            const valueAsNumber = Number(event.target.value); // "30" -> 30
            setDurationMinutes(valueAsNumber); //  Save duration to state
          }}
        />
      </label>
      {/* Submit button to trigger form submission */}
      <button type="submit">
        Create Session
      </button>


    </form>

  );
};

//  Export the component so App.tsx can use it
export default CreateSessionForm;
