import { FormEvent } from "react";

export function isValidIranianNationalCode(input: string) {
    if (!/^\d{10}$/.test(input)) return false;
    const check = +input[9];
    const sum = input.split('').slice(0, 9).reduce((acc, x, i) => acc + +x * (10 - i), 0) % 11;
    return sum < 2 ? check === sum : check + sum === 11;
}

export function persianCharacterAllowed(e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const inputElement = e.target as HTMLInputElement;
    // Only allow Persian characters and spaces
    inputElement.value = inputElement.value.replace(/[^\u0600-\u06FF\u0660-\u0669\u06F0-\u06F9\s0-9.]/g, '');
}

export function isPersianCharactersOnly(input: string): boolean {
    // Check if the input contains only Persian characters, numbers, and spaces
    const persianRegex = /^[\u0600-\u06FF\u0660-\u0669\u06F0-\u06F9\s0-9.]*$/;
    return persianRegex.test(input);
}