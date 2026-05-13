import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getAllProducts = createAsyncThunk("products/getAllProducts",async()=>{
    const result = await axios.get("https://dummyjson.com/products")
    console.log(result);
    return result.data.products
})


const productSlice = createSlice({
    name: 'products',
    initialState:{
        loading: true,
        allProducts:[],
        dummyAllproducts:[],
        error:""
    },
    reducers:{
        // resolve only synchronous functions
        searchProduct:(state,action)=>{
            state.allProducts = state.dummyAllproducts.filter(item=>item.title.toLowerCase().includes(action.payload.toLowerCase()))
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(getAllProducts.fulfilled,(state,action)=>{
            state.allProducts = action.payload
            state.dummyAllproducts = action.payload
            state.loading = false
            state.error = ""
        })
        builder.addCase(getAllProducts.pending,(state,action)=>{
            state.allProducts = []
            state.dummyAllproducts = []
            state.loading = true
            state.error = ""
        })
        builder.addCase(getAllProducts.rejected,(state,action)=>{
            state.allProducts = []
            state.dummyAllproducts = []
            state.loading = false
            state.error = "API call failed"
        })

    }
})
export default productSlice.reducer
export const {searchProduct} = productSlice.actions