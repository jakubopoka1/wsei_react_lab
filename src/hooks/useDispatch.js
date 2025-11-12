import { useContext } from "react";
import { AppContext } from "../data/AppProvider";

export const useDispatch = () => {
	const { dispatch } = useContext(AppContext);
	return dispatch;
};
