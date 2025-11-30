import { createContext, useContext, useState } from "react";

const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [registeredEvents, setRegisteredEvents] = useState([]);

  // NEW → controls when full dashboard content appears
  const [showFullDashboard, setShowFullDashboard] = useState(false);

  return (
    <EventContext.Provider
      value={{
        registeredEvents,
        setRegisteredEvents,
        showFullDashboard,
        setShowFullDashboard
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => useContext(EventContext);
