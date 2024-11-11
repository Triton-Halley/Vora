import { TResponseError } from "@/@types/type";
import { AxiosError } from "axios";

export type Safe<T> =
    | {
        success: true;
        data: T;
    }
    | {
        success: false;
        error: string;
    };



export function safe<T>(promise: Promise<T>, err?: string): Promise<Safe<T>>;
export function safe<T>(func: () => T, err?: string): Safe<T>;
export function safe<T>(promiseOrFunc: Promise<T> | (() => T), err?: string): Promise<Safe<T>> | Safe<T> {
    if (promiseOrFunc instanceof Function) {

        return safeSync(promiseOrFunc, err);
    }
    return safeAsync(promiseOrFunc, err);

}

async function safeAsync<T>(promise: Promise<T>, err?: string): Promise<Safe<T>> {
    try {
        const data = await promise;
        return { data, success: true }
    } catch (e) {
        // Report Error here 
        throw e;
    }
}

function safeSync<T>(func: () => T, err?: string): Safe<T> {
    try {
        const data = func();
        return { data, success: true };
    } catch (e) {
        if (err) {
            return { success: false, error: err }
        }
        if (e instanceof Error) {
            return { success: false, error: e.message }
        }
        if (e instanceof AxiosError) {
            const responseError: TResponseError = e?.response?.data as TResponseError
            return { success: false, error: responseError.message }
        }
        return { success: false, error: "Something went wrong" }
    }
}