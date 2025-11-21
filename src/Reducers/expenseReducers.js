const initialState = {
  income: JSON.parse(localStorage.getItem("incomeDetail")) || [],
  expense: JSON.parse(localStorage.getItem("expenseDetail")) || [],
  balance: 0,
};

export const expenseReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_INCOME":
      const localIncome = [...state.income, action.payload];
      localStorage.setItem("incomeDetail", JSON.stringify(localIncome));
      return {
        ...state,
        income: localIncome,
        balance: state.balance + Number(action.payload.amount),
      };

    case "ADD_EXPENSE":
      const localExpense = [...state.expense, action.payload];
      localStorage.setItem("expenseDetail", JSON.stringify(localExpense));
      return {
        ...state,
        expense : localExpense,
        balance : state.balance - Number(action.payload.amount)
      }

    default:
      return state;
  }
};
