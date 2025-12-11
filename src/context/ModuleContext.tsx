// src/context/ModuleContext.tsx
import { createContext, useContext, useEffect, useState } from "react";
import { db } from "../firebase/firebaseConfig";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import { useAuth } from "./AuthContext";

interface Module {
  id: string;
  name: string;
}

interface Submodule {
  id: string;
  moduleId: string;
  name: string;
  parentId: string | null;
}

interface DailyLog {
  id: string;
  moduleId: string;
  submoduleId: string;
  timeSpent: number;
  learned: string;
  notes: string;
  date: string;
}

interface ModuleContextType {
  modules: Module[];
  submodules: Submodule[];
  logs: DailyLog[];
  addModule: (title: string) => Promise<void>;
  addSubmodule: (
    moduleId: string,
    title: string,
    parentId?: string | null
  ) => Promise<void>;
  addDailyLog: (
    moduleId: string,
    submoduleId: string,
    timeSpent: number,
    learned: string,
    notes: string
  ) => Promise<void>;
  addLog: (log: { moduleId: string; submoduleId: string; timeSpent: number; learned: string; notes: string; date: string }) => Promise<void>;
}

const ModuleContext = createContext<ModuleContextType | null>(null);

export const ModuleProvider = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();

  const [modules, setModules] = useState<Module[]>([]);
  const [submodules, setSubmodules] = useState<Submodule[]>([]);
  const [logs, setLogs] = useState<DailyLog[]>([]);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "modules"),
      where("uid", "==", user.uid),
      orderBy("title")
    );

    return onSnapshot(q, (snapshot) =>
      setModules(
        snapshot.docs.map((d) => {
          const data = d.data() as any;
          // Gracefully handle legacy "title" field by mapping it to name
          return {
            id: d.id,
            name: data.name ?? data.title ?? "",
          } as Module;
        })
      )
    );
  }, [user]);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "submodules"),
      where("uid", "==", user.uid)
    );

    return onSnapshot(q, (snapshot) =>
      setSubmodules(
        snapshot.docs.map((d) => {
          const data = d.data() as any;
          return {
            id: d.id,
            moduleId: data.moduleId,
            name: data.name ?? data.title ?? "",
            parentId: data.parentId ?? null,
          } as Submodule;
        })
      )
    );
  }, [user]);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "logs"),
      where("uid", "==", user.uid),
      orderBy("date", "desc")
    );

    return onSnapshot(q, (snapshot) =>
      setLogs(
        snapshot.docs.map((d) => {
          const data = d.data() as any;
          return {
            id: d.id,
            moduleId: data.moduleId,
            submoduleId: data.submoduleId,
            timeSpent: data.timeSpent ?? data.hours ?? 0,
            learned: data.learned ?? "",
            notes: data.notes ?? data.note ?? "",
            date: data.date,
          } as DailyLog;
        })
      )
    );
  }, [user]);

  // Add: module, submodule, log
  const addModule = async (title: string) => {
    await addDoc(collection(db, "modules"), {
      name: title,
      uid: user?.uid,
    });
  };

  const addSubmodule = async (
    moduleId: string,
    title: string,
    parentId: string | null = null
  ) => {
    await addDoc(collection(db, "submodules"), {
      moduleId,
      name: title,
      parentId,
      uid: user?.uid,
    });
  };

  const addDailyLog = async (
    moduleId: string,
    submoduleId: string,
    timeSpent: number,
    learned: string,
    notes: string
  ) => {
    await addDoc(collection(db, "logs"), {
      moduleId,
      submoduleId,
      timeSpent,
      learned,
      notes,
      date: new Date().toISOString(),
      uid: user?.uid,
    });
  };

  const addLog = async (log: { moduleId: string; submoduleId: string; timeSpent: number; learned: string; notes: string; date: string }) => {
    await addDoc(collection(db, "logs"), {
      ...log,
      uid: user?.uid,
    });
  };

  return (
    <ModuleContext.Provider
      value={{ modules, submodules, logs, addModule, addSubmodule, addDailyLog, addLog }}
    >
      {children}
    </ModuleContext.Provider>
  );
};

export const useModules = () => useContext(ModuleContext)!;
