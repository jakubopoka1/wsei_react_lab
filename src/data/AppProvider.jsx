import React, { useReducer } from "react";
import AppReducer from "./AppReducer";
import AppContext from "./AppContext";
import { people } from "../module-data";

export const AppProvider = ({ children }) => {
	const [state, dispatch] = useReducer(AppReducer, people);

	return (
		<AppContext.Provider value={{ items: state, dispatch }}>
			{children}
		</AppContext.Provider>
	);
};
