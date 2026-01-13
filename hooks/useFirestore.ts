import { db } from "@/config/firebase.config";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  setDoc,
  where,
} from "firebase/firestore";

export const useFirestore = () => {
  const addDocument = async (collectionName: string, data: any) => {
    try {
      const docRef = await addDoc(collection(db, collectionName), data);
      return { success: true, id: docRef.id };
    } catch (error: any) {
      console.error(
        `useFirestore.addDocument (${collectionName}) error:`,
        error
      );
      return { success: false, error: error.message };
    }
  };

  const setDocument = async (
    collectionName: string,
    docId: string,
    data: any
  ) => {
    try {
      await setDoc(doc(db, collectionName, docId), data);
      return { success: true };
    } catch (error: any) {
      console.error(
        `useFirestore.setDocument (${collectionName}) error:`,
        error
      );
      return { success: false, error: error.message };
    }
  };

  const getDocument = async (collectionName: string, docId: string) => {
    try {
      const docRef = doc(db, collectionName, docId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
      } else {
        return { success: false, error: "Document not found" };
      }
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  const getAllDocuments = async (collectionName: string) => {
    try {
      const querySnapshot = await getDocs(collection(db, collectionName));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      return { success: true, data };
    } catch (error: any) {
      console.error(`getAllDocuments (${collectionName}) error:`, error);
      return { success: false, error: error.message };
    }
  };

  // Real-time listener for a collection
  const useCollectionListener = (
    collectionName: string,
    callback: (data: any[]) => void
  ) => {
    return onSnapshot(
      collection(db, collectionName),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        callback(data);
      },
      (error) => {
        console.error(`Error listening to ${collectionName}:`, error);
      }
    );
  };

  const queryCollection = async (
    collectionName: string,
    field: string,
    operator: any,
    value: any
  ) => {
    try {
      const q = query(
        collection(db, collectionName),
        where(field, operator, value)
      );
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  return {
    addDocument,
    setDocument,
    getDocument,
    useCollectionListener, // Hook-like function but safe to call inside effects if dependency managed manually or used outside
    queryCollection,
    getAllDocuments,
  };
};
