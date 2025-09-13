
# ShopEase API Documentation

## Base URL
`http://localhost:5000/api`

## Authentication
All protected endpoints require a JWT token sent in the Authorization header:
```
Authorization: Bearer YOUR_TOKEN
```

### Authentication Endpoints

#### Register a new user
- **URL**: `/auth/register`
- **Method**: `POST`
- **Auth required**: No
- **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Success Response**:
  - **Code**: 201 Created
  - **Content**: 
    ```json
    {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "isAdmin": false,
      "token": "JWT_TOKEN"
    }
    ```

#### Login user
- **URL**: `/auth/login`
- **Method**: `POST`
- **Auth required**: No
- **Request Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: 
    ```json
    {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "isAdmin": false,
      "token": "JWT_TOKEN"
    }
    ```

### User Endpoints

#### Get user profile
- **URL**: `/auth/me`
- **Method**: `GET`
- **Auth required**: Yes
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: 
    ```json
    {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "isAdmin": false
    }
    ```

#### Update user profile
- **URL**: `/auth/me`
- **Method**: `PUT`
- **Auth required**: Yes
- **Request Body**:
  ```json
  {
    "name": "John Updated",
    "email": "john@example.com",
    "password": "newpassword123"
  }
  ```
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: 
    ```json
    {
      "_id": "user_id",
      "name": "John Updated",
      "email": "john@example.com",
      "isAdmin": false,
      "token": "NEW_JWT_TOKEN"
    }
    ```

### Product Endpoints

#### Get all products
- **URL**: `/products`
- **Method**: `GET`
- **Auth required**: No
- **Query Parameters**:
  - `page`: Page number (default: 1)
  - `keyword`: Search term for product name
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: 
    ```json
    {
      "products": [
        {
          "_id": "product_id",
          "name": "Product Name",
          "price": 29.99,
          "imageUrl": "image_url",
          "description": "Product description",
          "category": "Category",
          "stock": 10,
          "rating": 4.5,
          "numReviews": 12
        }
      ],
      "page": 1,
      "pages": 5
    }
    ```

#### Get a single product
- **URL**: `/products/:id`
- **Method**: `GET`
- **Auth required**: No
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: 
    ```json
    {
      "_id": "product_id",
      "name": "Product Name",
      "price": 29.99,
      "imageUrl": "image_url",
      "description": "Product description",
      "category": "Category",
      "stock": 10,
      "rating": 4.5,
      "numReviews": 12,
      "reviews": []
    }
    ```

#### Create product (Admin only)
- **URL**: `/products`
- **Method**: `POST`
- **Auth required**: Yes (Admin)
- **Request Body**:
  ```json
  {
    "name": "New Product",
    "price": 39.99,
    "imageUrl": "image_url",
    "description": "Product description",
    "category": "Category",
    "stock": 15
  }
  ```
- **Success Response**:
  - **Code**: 201 Created
  - **Content**: Created product object

#### Update product (Admin only)
- **URL**: `/products/:id`
- **Method**: `PUT`
- **Auth required**: Yes (Admin)
- **Request Body**: Fields to update
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Updated product object

### Cart Endpoints

#### Get user cart
- **URL**: `/cart`
- **Method**: `GET`
- **Auth required**: Yes
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Cart object with items and total price

#### Add to cart
- **URL**: `/cart`
- **Method**: `POST`
- **Auth required**: Yes
- **Request Body**:
  ```json
  {
    "productId": "product_id",
    "quantity": 2
  }
  ```
- **Success Response**:
  - **Code**: 201 Created
  - **Content**: Updated cart object

#### Remove from cart
- **URL**: `/cart/:productId`
- **Method**: `DELETE`
- **Auth required**: Yes
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Updated cart object

#### Clear cart
- **URL**: `/cart`
- **Method**: `DELETE`
- **Auth required**: Yes
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: 
    ```json
    {
      "message": "Cart cleared"
    }
    ```

### Order Endpoints

#### Create order
- **URL**: `/orders`
- **Method**: `POST`
- **Auth required**: Yes
- **Request Body**:
  ```json
  {
    "orderItems": [
      {
        "name": "Product Name",
        "quantity": 2,
        "imageUrl": "image_url",
        "price": 29.99,
        "product": "product_id"
      }
    ],
    "shippingAddress": {
      "address": "123 Street",
      "city": "City",
      "postalCode": "12345",
      "country": "Country"
    },
    "paymentMethod": "PayPal",
    "taxPrice": 5.99,
    "shippingPrice": 10,
    "totalPrice": 75.98
  }
  ```
- **Success Response**:
  - **Code**: 201 Created
  - **Content**: Created order object

#### Get user orders
- **URL**: `/orders/myorders`
- **Method**: `GET`
- **Auth required**: Yes
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Array of user's order objects

#### Get order by ID
- **URL**: `/orders/:id`
- **Method**: `GET`
- **Auth required**: Yes
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Order object

#### Update order to paid status
- **URL**: `/orders/:id/pay`
- **Method**: `PUT`
- **Auth required**: Yes
- **Request Body**:
  ```json
  {
    "id": "payment_id",
    "status": "COMPLETED",
    "update_time": "2023-01-01T12:00:00Z",
    "payer": {
      "email_address": "customer@example.com"
    }
  }
  ```
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Updated order object

### Search Endpoints

#### Search products
- **URL**: `/search`
- **Method**: `GET`
- **Auth required**: No
- **Query Parameters**:
  - `keyword`: Search term
  - `category`: Filter by category
  - `minPrice`: Minimum price
  - `maxPrice`: Maximum price
  - `rating`: Minimum rating
  - `inStock`: "true" to show only in-stock products
  - `sortBy`: Field to sort by
  - `order`: "asc" or "desc"
  - `page`: Page number
  - `pageSize`: Number of results per page
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Object with products and pagination info

### Coupon Endpoints

#### Apply coupon to cart
- **URL**: `/coupons/apply`
- **Method**: `POST`
- **Auth required**: Yes
- **Request Body**:
  ```json
  {
    "code": "DISCOUNT20"
  }
  ```
- **Success Response**:
  - **Code**: 200 OK
  - **Content**:
    ```json
    {
      "message": "Coupon applied successfully",
      "discount": 15.99,
      "code": "DISCOUNT20",
      "finalPrice": 59.99
    }
    ```

## Admin-Only Endpoints

### User Management

#### Get all users
- **URL**: `/auth/users`
- **Method**: `GET`
- **Auth required**: Yes (Admin)
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Array of user objects

#### Get user by ID
- **URL**: `/auth/users/:id`
- **Method**: `GET`
- **Auth required**: Yes (Admin)
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: User object

#### Update user
- **URL**: `/auth/users/:id`
- **Method**: `PUT`
- **Auth required**: Yes (Admin)
- **Request Body**: Fields to update
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Updated user object

#### Delete user
- **URL**: `/auth/users/:id`
- **Method**: `DELETE`
- **Auth required**: Yes (Admin)
- **Success Response**:
  - **Code**: 200 OK
  - **Content**:
    ```json
    {
      "message": "User removed"
    }
    ```

### Coupon Management

#### Create coupon
- **URL**: `/coupons`
- **Method**: `POST`
- **Auth required**: Yes (Admin)
- **Request Body**:
  ```json
  {
    "code": "DISCOUNT20",
    "description": "20% off on all products",
    "discountType": "percentage",
    "discountAmount": 20,
    "minPurchase": 50,
    "maxDiscount": 100,
    "startDate": "2023-01-01T00:00:00Z",
    "endDate": "2023-12-31T23:59:59Z",
    "usageLimit": 100
  }
  ```
- **Success Response**:
  - **Code**: 201 Created
  - **Content**: Created coupon object

#### Get all coupons
- **URL**: `/coupons`
- **Method**: `GET`
- **Auth required**: Yes (Admin)
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Array of coupon objects

#### Get coupon by ID
- **URL**: `/coupons/:id`
- **Method**: `GET`
- **Auth required**: Yes (Admin)
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Coupon object

#### Update coupon
- **URL**: `/coupons/:id`
- **Method**: `PUT`
- **Auth required**: Yes (Admin)
- **Request Body**: Fields to update
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Updated coupon object

#### Delete coupon
- **URL**: `/coupons/:id`
- **Method**: `DELETE`
- **Auth required**: Yes (Admin)
- **Success Response**:
  - **Code**: 200 OK
  - **Content**:
    ```json
    {
      "message": "Coupon removed"
    }
    ```

### Order Management

#### Get all orders
- **URL**: `/orders`
- **Method**: `GET`
- **Auth required**: Yes (Admin)
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Array of order objects

#### Update order to delivered
- **URL**: `/orders/:id/deliver`
- **Method**: `PUT`
- **Auth required**: Yes (Admin)
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Updated order object
