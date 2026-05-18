/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { auth, db } from '../services/firebase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true)

      if (!firebaseUser) {
        setUser(null)
        setRole(null)
        setLoading(false)
        return
      }

      const userRef = doc(db, 'users', firebaseUser.uid)
      const snapshot = await getDoc(userRef)
      const userRole = snapshot.exists() ? snapshot.data().role : 'colaborador'

      if (!snapshot.exists()) {
        await setDoc(userRef, {
          email: firebaseUser.email,
          displayName: firebaseUser.displayName || '',
          role: userRole,
          createdAt: serverTimestamp(),
        })
      }

      setUser({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: firebaseUser.displayName || snapshot.data()?.displayName || '',
        role: userRole,
      })
      setRole(userRole)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const login = (email, password) => signInWithEmailAndPassword(auth, email, password)

  const register = async (email, password, selectedRole = 'colaborador') => {
    const credential = await createUserWithEmailAndPassword(auth, email, password)

    await setDoc(doc(db, 'users', credential.user.uid), {
      email,
      role: selectedRole,
      displayName: email.split('@')[0],
      createdAt: serverTimestamp(),
    })

    setRole(selectedRole)
    setUser({
      uid: credential.user.uid,
      email: credential.user.email,
      displayName: email.split('@')[0],
      role: selectedRole,
    })
    return credential
  }

  const logout = () => signOut(auth)

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      register,
      logout,
      isAdmin: role === 'admin',
      isEvaluador: role === 'evaluador',
      isColaborador: role === 'colaborador',
    }),
    [user, loading, role],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }

  return context
}
