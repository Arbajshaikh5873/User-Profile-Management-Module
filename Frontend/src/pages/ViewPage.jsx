import { Plus, Users } from "lucide-react";
import useProfile from "../hooks/useProfile";
import UserCard from "./UserCard";

const ViewPage = ({ onAddNew }) => {
          const { users, setEditingUserId } = useProfile();

          const handleAddNew = () => {
                    setEditingUserId(null); // Clear editing state
                    onAddNew();
          };

          if (users.length === 0) {
                    return (
                              <div className="bg-white p-12 rounded-2xl shadow-xl text-center">
                                        <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                                  <Users size={48} className="text-blue-600" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-800 mb-2">No Profiles Yet</h3>
                                        <p className="text-gray-600 mb-6">Get started by creating your first profile</p>
                                        <button
                                                  onClick={handleAddNew}
                                                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 mx-auto hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
                                        >
                                                  <Plus size={20} />
                                                  Create Profile
                                        </button>
                              </div>
                    );
          }

          return (
                    <div className="space-y-6">
                              <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                                  All Profiles ({users.length})
                                        </h2>
                                        <button
                                                  onClick={handleAddNew}
                                                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
                                        >
                                                  <Plus size={20} />
                                                  Add New
                                        </button>
                              </div>
                              {users.map((user) => (
                                        <UserCard key={user.id} user={user} />
                              ))}
                    </div>
          );
};


export default ViewPage;
