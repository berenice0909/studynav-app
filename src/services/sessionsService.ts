// src/services/sessionsService.ts

// Import Firestore helpers in ONE place only
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

//  Import the initialized Firebase app
import { app } from "../firebase"; 

//  Initialize Firestore once for this service
const db = getFirestore(app);

// Define the shape of data needed to create a session
interface CreateSessionInput {
  description: string; //  What is being studied
  durationMinutes: number; // Length of session
  latitude: number; //  Session latitude
  longitude: number; // Session longitude
}

// Create and save a session in Firestore
export const createSession = async (
  session: CreateSessionInput
): Promise<string> => {
  // Add a new document to the "sessions" collection
  const docRef = await addDoc(collection(db, "sessions"), {
    description: session.description, //  Save description
    durationMinutes: session.durationMinutes, //  Save duration
    latitude: session.latitude, //  Save latitude
    longitude: session.longitude, // Save longitude
    createdAt: serverTimestamp(), // Let Firebase set timestamp
  });

  // Return the generated document ID
  return docRef.id;
};
