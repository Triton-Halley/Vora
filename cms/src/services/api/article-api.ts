import { TPageableResponse } from "@/@types/type";
import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { apiCall } from "@/lib/myFetch";
import { TGetAttachmentResponse } from "./attachment-api";
import { TUserResponse } from "./user-api";
import { TGetCategoryResponse } from './category-api';
import { TMetatags } from "@/lib/features/article/articleSlice";
import { IRequestProps } from "./pcr-api";

export type TCreateArticleRequest = {
    title: string;
    status: number;
    readingTime: number;
    tags: string
    category: string;
    content: any[];
    coverImage_id?: number;
    summery: string;
    metatags?: TMetatags
}

export type TUpdateArticleRequest = {
    title?: string;
    status?: number;
    readingTime?: number;
    tags?: string
    category?: string;
    content?: any[];
    coverImage_id?: number;
    summery: string;
    metatags?: TMetatags
}

export type TGetArticleResponse = {
    id: number,
    title: string;
    coverImage?: TGetAttachmentResponse
    author: TUserResponse
    category: TGetCategoryResponse
    status: number;
    readingTime: number;
    content: any[]
    tags: string;
    update_date: number;
    create_date: number;
    comments: any[];
    summery: string;
    metatags?: TMetatags
}

export interface IGetArticleById extends IRequestProps {
    article_id: string
}

export interface IGetAllArticle extends IRequestProps {
    page?: number;
    length?: number;
}

export async function create_article({ article }: { article: TCreateArticleRequest }) {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/articles/create`;
    return await apiCall(url, {
        method: "POST",
        data: article
    });
}
export async function get_all_article(params: IGetAllArticle) {
    const query_string = new URLSearchParams();
    if (params.page) query_string.append("page", params.page.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/articles/get-all?${query_string.toString()}`;
    return await apiCall<TPageableResponse<TGetArticleResponse>>(url, {
        method: "GET",
        ...params.options
    });
}
export async function get_one_article(params: IGetArticleById): Promise<TGetArticleResponse> {
    const query_string = new URLSearchParams();
    if (params.article_id) query_string.append("article_id", params.article_id)
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/articles/get-one?${query_string.toString()}`;
    return await apiCall<TGetArticleResponse>(url, {
        method: "GET",
        ...params.options
    }) as TGetArticleResponse;
}
export async function update_article({ article_id, article }: { article_id: number, article: TUpdateArticleRequest }) {
    console.log("api cover id : ", article.coverImage_id, "///", article)
    const query_string = new URLSearchParams();
    if (article_id) query_string.append("article_id", article_id.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/articles/update?${query_string.toString()}`;
    return await apiCall(url, {
        method: "PUT",
        data: article
    });
}
export async function move_article_to_trash({ article_id }: { article_id: number }) {
    const query_string = new URLSearchParams();
    if (article_id) query_string.append("article_id", article_id.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/articles/move-to-trash?${query_string.toString()}`;
    return await apiCall(url, {
        method: "PUT"
    });
}
export async function restore_article_from_trash({ article_id }: { article_id: number }) {
    const query_string = new URLSearchParams();
    if (article_id) query_string.append("article_id", article_id.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/articles/restore-from-trash?${query_string.toString()}`;
    return await apiCall(url, {
        method: "PUT"
    });
}
export async function delete_article({ article_id }: { article_id: number }) {
    const query_string = new URLSearchParams();
    if (article_id) query_string.append("article_id", article_id.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/articles/delete?${query_string.toString()}`;
    return await apiCall(url, {
        method: "DELETE"
    });
}