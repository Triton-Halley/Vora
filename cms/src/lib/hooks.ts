import { useDispatch, useSelector, useStore } from 'react-redux'
import type { AppArticleDispatch, ArticleStore, ArticleRootState } from './stores'

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppArticleDispatch = useDispatch.withTypes<AppArticleDispatch>()
export const useAppArticleSelector = useSelector.withTypes<ArticleRootState>()
export const useAppArticleStore = useStore.withTypes<ArticleStore>()