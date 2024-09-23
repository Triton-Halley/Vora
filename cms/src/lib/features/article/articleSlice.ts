import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export type TMetatags = {
    description?: string
    robots?: string
    googlebot?: string
    google?: string
    google_site_verification?: string
    viewport?: string
    charset?: string
    rating?: string
    googlebot_news?: string
}


export interface IArticleState {
    seo: {
        metatags: TMetatags
    }
}


const initialState: IArticleState = {
    seo: {
        metatags: {}
    }
}


export const articleSlice = createSlice({
    name: 'article_slice',
    initialState,
    reducers: {
        addMetatags(state, action: PayloadAction<TMetatags>) {
            return {
                ...state,
                seo: {
                    ...state.seo,
                    metatags: { ...state.seo.metatags, ...action.payload }
                }
            }
        },
        resetMetatags(state) {
            return {
                ...state,
                seo: {
                    ...state.seo,
                    metatags: {}
                }
            }
        }
    }
})


export const { addMetatags, resetMetatags } = articleSlice.actions
export default articleSlice.reducer