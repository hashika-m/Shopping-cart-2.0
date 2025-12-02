Shooping cart is an applcation where u can view the products with its image,name,price with add to cart button in home page and the items selected will be seen if we click view cart link present in navbar

Work flow: 
Home page:

1. As described above it cotains the products with its detail along with add to cart button
2. Once the button is clicked we will be alerted that this item is added into cart
3. Based on the selection of items, the cart will also get updated dynamically
4. After selection of the item the add to cart button it will again an alert of 'item is added'.
5. Then add to cart button toggles to remove from cart button. If we want to deselect the item we can click it. It will throw an alter that 'do u want this item to removed from ur cart'. On its response it will remove the item from the cart.
6. Again the button toggle to add to cart. So that we can add item in future.

View cart page:

1. In this we can see the items selected by you in a list in cart modal and also no.of items present in the cart as a bage in navbar.
2. Based on adding/removing the items, the badge,buttons, cart, and total amount gets updated.
3. Based on the items Nd its price the total amount will be change and displayed dynamically
4. Along with each item u will have 'Remove ' button, on clicking it u can remove item from cart also and u will get an alert for the action
5. Once item is removed from cart total amount changes and in home page that items remove to cart button toggles to add to cart.
6. An increment and decrement icon(+/-) is given to increase and decrease the quantiy of the product. 
7. If the quantiy of the product is below 1, it gets automatically removed from cart.
8. Based on the qantity the badge, subtotal( price of all the product in carts without discount of 10%), discount 10%(represents the amount to be discounted from the subtotal with respective to products in cart), final total(repesents the amount to be paid with 'minus of discount price from subtotal price' ) changes and updated dynamically.



# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
