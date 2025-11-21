import { combineReducers, createStore } from "redux";
import { expenseReducer } from "./Reducers/expenseReducers";

const rootReducer = combineReducers({
  expense: expenseReducer,
});

const store = createStore(rootReducer);

export default store;
