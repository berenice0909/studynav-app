// src/types/Session.ts

//Define the shape of a study session stored in Firestore
export interface Session {
  description: string; //What the user is studying
  durationMinutes: number; // Length of session in minutes
  latitude: number; // Latitude where the session takes place
  longitude: number; // Longitude where the session takes place
  createdAt: unknown; //  Firestore timestamp (typed loosely for now)
}
