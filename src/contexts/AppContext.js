import { createContext } from "react";

const AppContext = createContext(
  {
    size: 3,
    setSize: () => {},

    cell: null,
    setCell: () => {},

    theme: "default",
    dispatchTheme: () => {}
  }
)

export default AppContext;