import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addExpense, addIncome } from './Actions/expenseActions';

const initialState = {
  type: "",
  category: "",
  amount: 0,
  date: new Date(),
}

function MainPage() {
  // === useDispatch() function
  const dispatch = useDispatch();

  // ===== state for managing form data
  const [formData, setFormData] = useState(initialState);

  // ==== Extracting all keys using destructuring
  const { type, category, amount, date } = formData;

  // ===== useSelctor() for extracting state form store
  const { income, expense, balance } = useSelector((state) => state.expense);

  // ===== fuctions for claculating total income and expense amount 
  const incomeAmount = income?.reduce((acc, inc) => {
    return acc + Number(inc.amount)
  }, 0);

  const expenseAmount = expense?.reduce((acc, exp) => {
    return acc + Number(exp.amount)
  }, 0);


  const handleSubmit = () => {
    if (type === "income") {
      dispatch(addIncome(formData))
    } else if (type === "expense") {
      dispatch(addExpense(formData))
    }

    setFormData(initialState)
  }

  return (
    <div className="min-h-screen bg-[url('/bg-image.png')] bg-cover flex items-center justify-center">
      <div className='flex justify-center items-center gap-6 border-4 w-full max-w-6xl py-10'>



        <div className='bg-white rounded-2xl shadow-md p-6 w-full sm:w-80 text-center border-b-4 border-b-green-500'>
          <h2 className='text-2xl font-semibold mb-2'>Income</h2>
          <p className='text-3xl font-bold text-gray-800'>${incomeAmount}</p>

          <div className='text-center'>
            {income?.length === 0 ? (
              <p className='text-sm text-gray-400'>No income entries yet</p>
            ) : (
              income?.map((itm, idx) => (
                <div key={idx} className="flex justify-between items-center border border-gray-200 rounded-lg px-3 py-2 bg-green-50">

                  <div className="flex flex-col ">
                    <h3 className="font-bold"> ⭐{itm.category}</h3>
                    <p>${itm.amount}</p>
                    <p>{itm.date}</p>
                  </div>

                  <div className="space-x-2">
                    <button
                      className="bg-red-500 text-white text-xs px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                    <button
                      className="bg-blue-500 text-white text-xs px-3 py-1 rounded hover:bg-blue-600"
                    >
                      Edit
                    </button>
                  </div>

                </div>
              ))
            )}
          </div>

        </div>

        <div className='w-full sm:w-[420px] bg-white rounded-2xl p-8 text-center shadow-md'>
          <h2 className='text-2xl font-bold mb-2'>Expense Tracker</h2>
          <h3 className="text-xl font-semibold text-gray-600 mb-6">
            Total Balance ${balance}
          </h3>

          {/* <div className="space-y-4 text-left border-2"> */}
          <div className="space-y-4 text-left">

            <div className="flex justify-between gap-4">

              <div className='flex-1'>
                <label className='block text-sm text-gray-500'>Expense Type</label>
                <select
                  value={type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className='w-full border border-gray-300 rounded-lg p-2 mt-1 focus:right-2 focus:ring-blue-400 focus:outline-none'>
                  <option value="">Select Type</option>
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>

              <div className='flex-1'>
                <label className="block text-sm text-gray-500">Category</label>
                <select
                  value={category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className='w-full border border-gray-300 rounded-lg p-2 mt-1 focus:right-2 focus:ring-blue-400 focus:outline-none '>
                  <option value="">Select Category</option>
                  {type === "expense" ? (
                    <>
                      <option value="food">food</option>
                      <option value="transport">transport</option>
                      <option value="shopping">shopping</option>
                      <option value="bills">bills</option>
                    </>
                  ) : type === "income" ? (
                    <>
                      <option value="salary">Salary</option>
                      <option value="bonus">Bonus</option>
                      <option value="interest">Interest</option>
                      <option value="investment">Investment</option>
                    </>
                  ) : null}

                </select>
              </div>
            </div>


            <div className="flex justify-between gap-4 ">

              <div className='flex-1'>
                <label className="block text-sm text-gray-500">Amount</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="Enter Amount"
                  className='w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400 focus:outline-none' />
              </div>

              <div className='flex-1'>
                <label className="block text-sm text-gray-500">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className='w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400 focus:outline-none' />
              </div>

            </div>

            <button
              onClick={handleSubmit}
              className='w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition-colors mt-4'>Create Entry</button>

          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 w-full sm:w-80 text-center border-b-4 border-red-400">
          <h2 className='text-2xl font-semibold mb-2'>Expense</h2>
          <p className='text-3xl font-bold text-gray-700'>${expenseAmount}</p>


          <div className='text-center'>
            {expense?.length === 0 ? (
              <p className="text-sm text-gray-400">No expense entries yet</p>
            ) : (
              expense?.map((itm, idx) => (
                <div key={idx} className="flex justify-between items-center border border-gray-200 rounded-lg px-3 py-2 bg-green-50">

                  <div className="flex flex-col ">
                    <h3 className="font-bold"> ⭐{itm.category}</h3>
                    <p>${itm.amount}</p>
                    <p>{itm.date}</p>
                  </div>

                  <div className="space-x-2">
                    <button

                      className="bg-red-500 text-white text-xs px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                    <button

                      className="bg-blue-500 text-white text-xs px-3 py-1 rounded hover:bg-blue-600"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>


        </div>



      </div>
    </div>


  )
}

export default MainPage