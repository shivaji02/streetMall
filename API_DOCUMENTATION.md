# StreetMall API Documentation

## Overview
The StreetMall API provides endpoints for merchant discovery, reviews management, and coupons functionality. This REST API supports the StreetMall React Native mobile application.

**Base URL:** `https://admin.api.kittymagic.in`

## Authentication
Most endpoints require authentication using Bearer tokens. Include the token in the Authorization header:
```
Authorization: Bearer YOUR_TOKEN_HERE
```

## Response Format
All API responses follow this consistent format:

```json
{
  "success": boolean,
  "data": object | array,
  "message": string (optional),
  "error": string (optional)
}
```

## Endpoints

### 1. Merchants

#### GET /merchants
Get all merchants with optional filtering

**Query Parameters:**
- `q` (string, optional) - Search query for merchant name, category, or description
- `category` (string, optional) - Filter by merchant category
- `lat` (number, optional) - User's current latitude
- `lng` (number, optional) - User's current longitude  
- `radius` (number, optional) - Search radius in kilometers

**Example Request:**
```
GET /merchants?q=restaurant&category=Food&lat=40.7128&lng=-74.0060&radius=10
```

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Green Leaf Restaurant",
      "description": "Fresh organic meals with local ingredients",
      "category": "Restaurant",
      "image": "https://example.com/image.jpg",
      "images": ["https://example.com/image1.jpg"],
      "address": "123 Main St, New York, NY 10001",
      "phone": "+1-555-0123",
      "website": "https://greenleaf.com",
      "averageRating": 4.5,
      "totalReviews": 127,
      "location": {
        "latitude": 40.7128,
        "longitude": -74.0060
      },
      "slug": "green-leaf-restaurant",
      "outlets": []
    }
  ]
}
```

#### GET /merchants/:slug
Get detailed information about a specific merchant

**Path Parameters:**
- `slug` (string, required) - Merchant slug identifier

**Example Request:**
```
GET /merchants/green-leaf-restaurant
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Green Leaf Restaurant",
    "description": "Fresh organic meals with local ingredients...",
    "category": "Restaurant",
    "image": "https://example.com/image.jpg",
    "images": ["https://example.com/image1.jpg"],
    "address": "123 Main St, New York, NY 10001",
    "phone": "+1-555-0123",
    "website": "https://greenleaf.com",
    "averageRating": 4.5,
    "totalReviews": 127,
    "location": {
      "latitude": 40.7128,
      "longitude": -74.0060
    },
    "slug": "green-leaf-restaurant",
    "outlets": [
      {
        "id": "1",
        "name": "Green Leaf Downtown",
        "address": "456 Broadway, New York, NY 10001",
        "phone": "+1-555-0124",
        "location": {
          "latitude": 40.7589,
          "longitude": -73.9851
        }
      }
    ]
  }
}
```

### 2. Reviews

#### GET /merchants/:merchantId/reviews
Get all reviews for a specific merchant

**Path Parameters:**
- `merchantId` (string, required) - Merchant ID

**Example Request:**
```
GET /merchants/1/reviews
```

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "merchantId": "1",
      "userId": "user123",
      "userName": "John Doe",
      "rating": 5,
      "comment": "Excellent food and service!",
      "timestamp": "2024-01-15T10:30:00Z",
      "replies": []
    }
  ]
}
```

#### POST /merchants/:merchantId/reviews
Add a new review for a merchant

**Path Parameters:**
- `merchantId` (string, required) - Merchant ID

**Request Body:**
```json
{
  "rating": 5,
  "comment": "Excellent service and great food!"
}
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "id": "2",
    "merchantId": "1",
    "userId": "user123",
    "userName": "John Doe",
    "rating": 5,
    "comment": "Excellent service and great food!",
    "timestamp": "2024-01-15T11:00:00Z",
    "replies": []
  }
}
```

#### PUT /reviews/:reviewId
Update an existing review

**Path Parameters:**
- `reviewId` (string, required) - Review ID

**Request Body:**
```json
{
  "rating": 4,
  "comment": "Good service, updated after second visit."
}
```

#### DELETE /reviews/:reviewId
Delete a review

**Path Parameters:**
- `reviewId` (string, required) - Review ID

**Example Response:**
```json
{
  "success": true,
  "message": "Review deleted successfully"
}
```

#### GET /merchants/:merchantId/rating-breakdown
Get rating breakdown for a merchant

**Path Parameters:**
- `merchantId` (string, required) - Merchant ID

**Example Response:**
```json
{
  "success": true,
  "data": {
    "5": 45,
    "4": 32,
    "3": 15,
    "2": 8,
    "1": 3
  }
}
```

### 3. Coupons

#### GET /merchants/:merchantId/coupons
Get all coupons for a specific merchant

**Path Parameters:**
- `merchantId` (string, required) - Merchant ID

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "merchantId": "1",
      "merchantName": "Green Leaf Restaurant",
      "title": "20% Off Your First Order",
      "description": "Get 20% discount on your first order above $50",
      "discountText": "20% OFF",
      "promoCode": "FIRST20",
      "expiryDate": "2024-12-31T23:59:59Z",
      "isExpiringSoon": false
    }
  ]
}
```

#### GET /coupons
Get all available coupons from all merchants

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "merchantId": "1",
      "merchantName": "Green Leaf Restaurant",
      "title": "20% Off Your First Order",
      "description": "Get 20% discount on your first order above $50",
      "discountText": "20% OFF",
      "promoCode": "FIRST20",
      "expiryDate": "2024-12-31T23:59:59Z",
      "isExpiringSoon": false
    }
  ]
}
```

#### GET /coupons/:couponId
Get detailed information about a specific coupon

**Path Parameters:**
- `couponId` (string, required) - Coupon ID

### 4. User

#### GET /user
Get current user profile information

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "id": "user123",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "avatar": "https://example.com/avatar.jpg"
  }
}
```

## Error Handling

### HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

### Error Response Format
```json
{
  "success": false,
  "error": "Error message describing what went wrong",
  "data": null
}
```

## Sample Data for Testing

The React Native app includes fallback sample data for testing when the API is unavailable:

### Sample Merchants:
1. **Green Leaf Restaurant** (slug: `green-leaf-restaurant`)
2. **Bella Vista Salon** (slug: `bella-vista-salon`)
3. **Tech Hub Coffee** (slug: `tech-hub-coffee`)
4. **Fitness First Gym** (slug: `fitness-first-gym`)

## Deep Linking Support

The app supports deep linking with these URL patterns:
- `kittymagic://merchant/:slug`
- `https://kittymagic.app/merchant/:slug`
- `kittymagic://merchant/:merchantId/reviews`
- `https://kittymagic.app/merchant/:merchantId/reviews`

## Rate Limiting

API requests are rate-limited to prevent abuse:
- 100 requests per minute per IP
- 1000 requests per hour per authenticated user

## Postman Collection

Import the `StreetMall_API_Postman_Collection.json` file into Postman to test all endpoints with:
- Pre-configured requests
- Sample data
- Environment variables
- Automated tests
- Error handling examples

### Environment Variables
Set these variables in your Postman environment:
- `base_url`: https://admin.api.kittymagic.in
- `auth_token`: Your authentication token
- `merchant_id`: Sample merchant ID (e.g., "1")
- `merchant_slug`: Sample merchant slug (e.g., "green-leaf-restaurant")
- `review_id`: Sample review ID for testing
- `coupon_id`: Sample coupon ID for testing

## Support

For API support and questions:
- Email: api-support@kittymagic.in
- Documentation: https://docs.kittymagic.in
- Status Page: https://status.kittymagic.in
