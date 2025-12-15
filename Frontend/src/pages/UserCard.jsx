import { User, Mail, Phone, MapPin, Pencil, Trash2 } from "lucide-react";
import useProfile from "../hooks/useProfile";

const UserCard = ({ user }) => {
          const { setEditingUserId, deleteUser } = useProfile();

          return (
                    <div className="bg-white rounded-2xl shadow-lg p-6 flex gap-6 items-start hover:shadow-xl transition-all transform hover:-translate-y-1">
                              {user.imagePreview ? (
                                        <img
                                                  src={user.imagePreview}
                                                  className="w-24 h-24 rounded-full object-cover border-4 border-blue-100 shadow-md"
                                                  alt={user.name}
                                        />
                              ) : (
                                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center border-4 border-blue-100 shadow-md">
                                                  <User size={40} className="text-blue-600" />
                                        </div>
                              )}

                              <div className="flex-1">
                                        <h3 className="font-bold text-xl text-gray-800 mb-3">{user.name}</h3>
                                        <div className="space-y-2 text-gray-600">
                                                  <p className="flex items-center gap-2">
                                                            <Mail size={16} className="text-blue-600" />
                                                            <span>{user.email}</span>
                                                  </p>
                                                  <p className="flex items-center gap-2">
                                                            <Phone size={16} className="text-green-600" />
                                                            <span>{user.phone}</span>
                                                  </p>
                                                  <p className="flex items-center gap-2">
                                                            <MapPin size={16} className="text-red-600" />
                                                            <span>{user.address}</span>
                                                  </p>
                                        </div>
                              </div>

                              <div className="flex flex-col gap-2">
                                        <button
                                                  onClick={() => setEditingUserId(user.id)}
                                                  className="p-3 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                  title="Edit Profile"
                                        >
                                                  <Pencil size={20} />
                                        </button>
                                        <button
                                                  onClick={() => {
                                                            if (window.confirm("Are you sure you want to delete this profile?")) {
                                                                      deleteUser(user.id);
                                                            }
                                                  }}
                                                  className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                  title="Delete Profile"
                                        >
                                                  <Trash2 size={20} />
                                        </button>
                              </div>
                    </div>
          );
};
export default UserCard;
