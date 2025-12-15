import React, {
  useState,
  useMemo,
  useCallback,
  createContext,
} from "react";
import ViewPage from "./pages/ViewPage";
import AddEditPage from "./pages/AddEditPage";
export const ProfileContext = createContext();
export default function App() {
  const [users, setUsers] = useState([]);
  const [showAddPage, setShowAddPage] = useState(false);
  const [editingUserId, setEditingUserId] = useState(null);

  const saveUser = useCallback((user) => {
    setUsers((prev) => {
      if (user.id) {
        return prev.map((u) => (u.id === user.id ? user : u));
      }
      return [...prev, { ...user, id: Date.now() }];
    });
  }, []);

  const deleteUser = useCallback((userId) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
  }, []);

  const contextValue = useMemo(() => {
    return {
      users,
      saveUser,
      deleteUser,
      editingUserId,
      setEditingUserId,
    };
  }, [users, saveUser, deleteUser, editingUserId]);

  React.useEffect(() => {
    if (editingUserId) {
      setShowAddPage(true);
    }
  }, [editingUserId]);

  return (
    <ProfileContext.Provider value={contextValue}>
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
        <div className="max-w-4xl mx-auto">
          {showAddPage ? (
            <AddEditPage
              onBack={() => {
                setShowAddPage(false);
                setEditingUserId(null);
              }}
            />
          ) : (
            <ViewPage onAddNew={() => setShowAddPage(true)} />
          )}
        </div>
      </div>
    </ProfileContext.Provider>
  );
}