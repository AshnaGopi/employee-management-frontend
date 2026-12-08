import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../store/store";

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelectore = useSelector.withTypes<RootState>();
