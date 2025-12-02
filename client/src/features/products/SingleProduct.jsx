import { useParams } from "react-router-dom"
import { useSingleProductQuery } from "./productsApiSlice"
import { Card } from 'primereact/card';
import { Image } from 'primereact/image';
import { Divider } from 'primereact/divider';
import { Tag } from 'primereact/tag';
import { Button } from 'primereact/button';
import { useAddFirstMutation } from "../basket/BasketApiSlice";
import { useSelector } from "react-redux";
import { Toast } from 'primereact/toast';
import { useRef, useEffect } from "react";

const SingleProduct = () => {
    const { id } = useParams()
    const { data: product, isLoading, error } = useSingleProductQuery(id)
    const [addFirst, { isSuccess, isError, error: addError }] = useAddFirstMutation()
    const { isUserLoggedIn } = useSelector((state) => state.auth)
    const toast = useRef(null);

    useEffect(() => {
        if (isError) {
            toast.current.show({
                severity: 'info', summary: 'Message',
                detail: addError.data.message, life: 3000
            })
        } else if (isSuccess) {
            toast.current.show({
                severity: 'success', summary: 'Success',
                detail: "המוצר נוסף לסל בהצלחה", life: 3000
            })
        }
    }, [isSuccess, isError])

    if (isLoading) return <div>טוען פרטי מוצר...</div>;
    if (error || !product) return <div>שגיאה בטעינת המוצר או מוצר לא קיים</div>;

    return (
        <Card className="product-card p-4" >
            <Toast ref={toast} />
            <div className="flex gap-4">
                <div className="flex-1" dir="rtl">
                    <Divider />
                    <h1>{product.name}</h1>
                    <h2>{product.description}</h2>
                    <h3>{product.summary}</h3>
                    <div>{product.investoryStatus}</div>
                    <div className="flex justify-content-between align-items-center mt-3">
                        <Tag value={`$${product.price}`} severity="info" className="font-bold" />
                        <Button label="Add To Basket" onClick={() => addFirst(product._id)} icon="pi pi-shopping-cart" severity="success" disabled={product.inventoryStatus === 'OUTOFSTOCK' || !isUserLoggedIn} />
                    </div>
                </div>
                <div className="flex-1">
                    <Image
                        src={`http://localhost:1024/${product.image}`}
                        alt={product.name}
                        width="100%"
                        preview
                        className="hover-image"
                        style={{ width: '50rem' }}
                    />
                </div>
            </div>
        </Card>
    );
};

export default SingleProduct;



