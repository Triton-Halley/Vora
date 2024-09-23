import { configureStore } from '@reduxjs/toolkit'
import articleReducer from "@/lib/features/article/articleSlice"
export const makeArticleStore = () => {
  return configureStore({
    reducer: {
      articleReducer
    }
  })
}


// Infer the type of makeStore
export type ArticleStore = ReturnType<typeof makeArticleStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type ArticleRootState = ReturnType<ArticleStore['getState']>
export type AppArticleDispatch = ArticleStore['dispatch']