export const addIncome = (entry) => {
  return {
    type: "ADD_INCOME",
    payload: entry,
  };
};

export const addExpense = (entry) => {
  return {
    type: "ADD_EXPENSE",
    payload: entry,
  };
};
