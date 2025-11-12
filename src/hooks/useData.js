import { useContext } from "react";
import { AppContext } from "../data/AppProvider";

export const useData = () => {
	const { state } = useContext(AppContext);
	return state.items;
};
