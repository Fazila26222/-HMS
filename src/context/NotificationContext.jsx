import { createContext, useState } from "react";
import NotData from "../JSON/Notifications.json";

export const NotificationContext = createContext();
export const NotificationProvider = ({ children }) => {
  const [note, setNote] = useState(NotData);

  return (
    <NotificationContext.Provider
      value={{
        notifications: note,
        setNotifications: setNote
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};