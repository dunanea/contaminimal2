import { db, auth } from '../lib/firebase';
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  getDocs,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export const persistenceService = {
  /**
   * Save global user progress (UAs completed, Quizzes, etc.)
   */
  async saveProgress(userId: string, progress: { 
    completedUA?: string[], 
    completedQuizzes?: string[],
    theoryProgress?: Record<string, string[]>
  }) {
    // 1. Local storage as immediate cache
    localStorage.setItem('conta_progress_cache', JSON.stringify(progress));

    // 2. Firestore if online
    if (auth.currentUser) {
      const path = `users/${userId}/meta/progress`;
      try {
        await setDoc(doc(db, path), {
          ...progress,
          updatedAt: serverTimestamp()
        }, { merge: true });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    }
  },

  /**
   * Load global user progress
   */
  async loadProgress(userId: string) {
    const local = localStorage.getItem('conta_progress_cache');
    const localData = local ? JSON.parse(local) : null;

    if (!auth.currentUser) return localData;

    const path = `users/${userId}/meta/progress`;
    try {
      const snapshot = await getDoc(doc(db, path));
      if (snapshot.exists()) {
        const firestoreData = snapshot.data();
        // Here we could implement merge logic if needed
        return firestoreData;
      }
      return localData;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return localData;
    }
  },

  /**
   * Save state of a specific exercise
   */
  async saveExercise(userId: string, exerciseId: string, state: any) {
    localStorage.setItem(`conta_exercise_${exerciseId}`, JSON.stringify(state));

    if (auth.currentUser) {
      const path = `users/${userId}/exercises/${exerciseId}`;
      try {
        await setDoc(doc(db, path), {
          ...state,
          exerciseId,
          updatedAt: serverTimestamp()
        }, { merge: true });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    }
  },

  /**
   * Test connection with a dummy write/read
   */
  async testPersistence() {
    if (!auth.currentUser) return false;
    const path = `users/${auth.currentUser.uid}/meta/test`;
    try {
      await setDoc(doc(db, path), { test: true, time: serverTimestamp() });
      const snap = await getDoc(doc(db, path));
      return snap.exists();
    } catch (e) {
      console.warn("Persistence test failed:", e);
      return false;
    }
  }
};
