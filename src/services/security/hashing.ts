import bcrypt from "bcryptjs"

export function hashString (s:string):string {
    const salt = bcrypt.genSaltSync(10);
    return bcrypt.hashSync(s, salt);
}


export function comapre(s:string , hash:string):boolean{
    return bcrypt.compareSync(s,hash);
}