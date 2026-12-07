// Here desserts is an array of objects, can informally be called as a list too
const desserts=[
    {
        id:"1",
        title:"Tiramisu",
        cost:"100",
        rating:"4.5",
    },
    {
        id:"2",
        title:"Chocolate Cake",
        cost:"150",
        rating:"4.8",
    },
    {
        id:"3",
        title:"Cheesecake",
        cost:"180",
        rating:"4.6",
    },
    {
        id:"4",
        title:"Vanilla Ice Cream",
        cost:"80",
        rating:"4.2",
    },
    {
        id:"5",
        title:"Brownie",
        cost:"120",
        rating:"4.7",
    }
]

// Keep ratings above 4.5, then sort from highest to lowest.
const topRatedDesserts = desserts
    .filter((dessert) => Number(dessert.rating) > 4.5)
    .sort((a, b) => Number(b.rating) - Number(a.rating))

// Equivalent version using braces and explicit return statements:
// const topRatedDesserts = desserts
//     .filter((dessert) => {
//         return Number(dessert.rating) > 4.5
//     })
//     .sort((a, b) => {
//         return Number(b.rating) - Number(a.rating)
//     })

// Alternative: chain map() to create the JSX list elements directly.
// const dessertList = desserts
//     .filter((dessert) => Number(dessert.rating) > 4.5)
//     .sort((a, b) => Number(b.rating) - Number(a.rating))
//     .map((dessert) => (
//         <li key={dessert.id}>
//             {dessert.title} - Rating: {dessert.rating} - Cost: {dessert.cost}
//         </li>
//     ))
// Then render inside the component's JSX: <ul>{dessertList}</ul>

function ListTransformation() {
    return (
        <section>
            <h2>Desserts rated above 4.5</h2>
            <ul>
                {topRatedDesserts.map((dessert) => (
                    <li key={dessert.id}>
                        {dessert.title} - Rating: {dessert.rating} - Cost: {dessert.cost}
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default ListTransformation
