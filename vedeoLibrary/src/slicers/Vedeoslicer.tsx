
  import {createSlice} from '@reduxjs/toolkit'

  const initialState ={
    vedeos:[],
    vedeocount:0
  }

  const Vedeoslice= createSlice({
    name:'vedeos',
    initialState,
    reducers:{
    addToSaveList:(state:any,action)=>{
        state.vedeos.push(action.payload);
        state.vedeocount=state.vedeos.length;
    }
    }

  });

  export const {addToSaveList} =Vedeoslice.actions;
  export default Vedeoslice.reducer;
