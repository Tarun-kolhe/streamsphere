
import {configureStore} from '@reduxjs/toolkit'
import Vedeoslice from '.././slicers/Vedeoslicer'

export default configureStore({
    reducer: Vedeoslice
})