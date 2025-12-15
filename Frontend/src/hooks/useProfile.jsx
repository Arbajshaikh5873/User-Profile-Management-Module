import { useContext } from "react";
import { ProfileContext } from "../App";

const useProfile = () => {
          const context = useContext(ProfileContext);
          if (!context) {
                    throw new Error("useProfile must be used within ProfileContext");
          }
          return context;
};

export default useProfile;
