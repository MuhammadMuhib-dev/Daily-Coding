# Lab 10 - Redux Toolkit

## Run
    npm install
    npm run dev

## Structure
- src/store/store.js          -> Q1 configureStore (registers both slices)
- src/main.jsx                -> Q1 <Provider store={store}> wraps <App />
- src/store/counterSlice.js   -> Q2 createSlice: increment, decrement, incrementByAmount, reset
- src/components/Counter.jsx  -> Q2 useSelector + useDispatch UI
- public/products.json        -> Q3 custom static API
- src/store/productsSlice.js  -> Q3 createAsyncThunk + extraReducers (pending/fulfilled/rejected)
- src/components/ProductList.jsx -> Q3 dispatches thunk; shows loading, error and data

## Test the error state
Click "Simulate error" - the thunk requests a missing file and the rejected case shows the message.
