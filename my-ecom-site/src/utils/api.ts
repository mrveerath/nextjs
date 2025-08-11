export interface ProductType {
    id: number;
    title: string;
    price: number;
    category: string;
    description: string;
    image: string;
}


export default async function fetchProduct(): Promise<ProductType[]> {
    try {
        const response = await fetch('https://fakestoreapi.com/products?limit=120');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data as ProductType[];
    } catch (error) {
        console.log(error)
        return [];
    }

}
