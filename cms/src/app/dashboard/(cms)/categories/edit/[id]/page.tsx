import EditCategories from '@/components/cms/categories/edit-categories'
import { get_one } from '@/services/api/category-api';
import { cookies } from 'next/headers';
export interface IEditCategoryPage {
    params: { id: string };
    searchParams: {}
}

export default async function EditCategoryPage(props: IEditCategoryPage) {
    const token = cookies().get("token")


    try {
        const category = await get_one({
            category_id: props.params.id,
            options: {
                headers: {
                    Cookie: `token=${token?.value}`
                }
            }
        });
        return (
            <div>
                <EditCategories data={category} />
            </div>
        )
    } catch (error) {
        console.log(error)
        throw new Error("errr", { cause: error })
    }


}
