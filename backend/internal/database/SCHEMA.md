# StreetChef Database Schema Documentation

This document outlines the complete MongoDB database schema for the StreetChef application.

## Collections Overview

1. **users** - Core user authentication and profile data
2. **chef_profiles** - Extended profile data for chefs
3. **eater_profiles** - Extended profile data for eaters/consumers
4. **meals** - Meal listings created by chefs
5. **carts** - Shopping cart for eaters
6. **orders** - Order transactions and tracking
7. **reviews** - Reviews and ratings for meals and chefs
8. **notifications** - User notifications (in-app and email)
9. **chat_messages** - In-app chat between eaters and chefs
10. **promo_codes** - Promotional discount codes
11. **admin_logs** - Audit trail for admin actions

---

## Collection: `users`

Core user authentication and profile data for all user types.

```javascript
{
  _id: ObjectId,
  email: String (unique, required, indexed),
  phone: String (unique, sparse index),
  password_hash: String (required, bcrypt),
  role: String (required, enum: ['eater', 'chef', 'admin']),
  first_name: String (required),
  last_name: String (required),
  profile_photo: String (file path),
  email_verified: Boolean (default: false),
  email_verification_token: String,
  email_verification_expires: Date,
  password_reset_token: String,
  password_reset_expires: Date,
  refresh_tokens: [{
    token: String,
    expires_at: Date,
    created_at: Date
  }],
  is_active: Boolean (default: true),
  is_suspended: Boolean (default: false),
  suspension_reason: String,
  created_at: Date (default: now),
  updated_at: Date (default: now),
  last_login: Date
}
```

### Indexes
- `email` (unique)
- `phone` (unique, sparse)
- `role`
- `created_at`

### Relationships
- Referenced by: `chef_profiles`, `eater_profiles`, `meals`, `orders`, `reviews`, `notifications`, `chat_messages`

---

## Collection: `chef_profiles`

Extended profile data for chefs only. Links to users collection.

```javascript
{
  _id: ObjectId,
  user_id: ObjectId (required, ref: 'users', indexed),
  bio: String (max 500 chars),
  food_philosophy: String (max 1000 chars),
  cuisine_types: [String] (e.g., ['African', 'Vegan', 'Desserts']),
  kitchen_style: String,
  
  // Location & Delivery
  location: {
    type: String (default: 'Point'),
    coordinates: [Number] // [longitude, latitude]
  },
  address: String,
  delivery_radius_km: Number (default: 5),
  
  // Verification & Documents
  verification_status: String (enum: ['pending', 'approved', 'rejected'], default: 'pending'),
  verification_date: Date,
  rejected_reason: String,
  id_document_path: String (file path),
  id_document_type: String (enum: ['passport', 'national_id', 'drivers_license']),
  id_number: String,
  
  // Availability & Status
  is_active: Boolean (default: false), // Chef's toggle for accepting orders
  working_hours: [{
    day: String (enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']),
    open_time: String (e.g., '09:00'),
    close_time: String (e.g., '21:00'),
    is_closed: Boolean (default: false)
  }],
  
  // Stats (computed/cached)
  total_orders: Number (default: 0),
  completed_orders: Number (default: 0),
  average_rating: Number (default: 0),
  total_reviews: Number (default: 0),
  total_earnings: Number (default: 0),
  
  created_at: Date (default: now),
  updated_at: Date (default: now)
}
```

### Indexes
- `user_id` (unique)
- `verification_status`
- `location` (2dsphere for geospatial queries)
- `average_rating` (for sorting)
- `is_active`

### Relationships
- References: `users` (user_id)

---

## Collection: `eater_profiles`

Extended profile data for eaters/consumers.

```javascript
{
  _id: ObjectId,
  user_id: ObjectId (required, ref: 'users', indexed),
  
  // Dietary Preferences
  dietary_preferences: {
    allergens: [String] (e.g., ['nuts', 'dairy', 'shellfish']),
    diet_goals: [String] (e.g., ['low-carb', 'high-protein', 'vegan']),
    cuisine_preferences: [String],
    spice_level: String (enum: ['mild', 'medium', 'hot'])
  },
  
  // Delivery Addresses
  addresses: [{
    _id: ObjectId,
    label: String (e.g., 'Home', 'Work'),
    street_address: String (required),
    city: String (required),
    province: String,
    postal_code: String,
    location: {
      type: String (default: 'Point'),
      coordinates: [Number] // [longitude, latitude]
    },
    delivery_instructions: String,
    is_default: Boolean (default: false)
  }],
  
  // Favorites
  favorite_chefs: [ObjectId] (ref: 'users'),
  favorite_meals: [ObjectId] (ref: 'meals'),
  
  // Stats
  total_orders: Number (default: 0),
  created_at: Date (default: now),
  updated_at: Date (default: now)
}
```

### Indexes
- `user_id` (unique)
- `addresses.location` (2dsphere)

### Relationships
- References: `users` (user_id), `meals` (favorite_meals)

---

## Collection: `meals`

Meal listings created by chefs.

```javascript
{
  _id: ObjectId,
  chef_id: ObjectId (required, ref: 'users', indexed),
  
  // Basic Info
  name: String (required, indexed for text search),
  description: String (required, max 1000 chars, indexed for text search),
  price: Number (required, min: 0),
  
  // Meal Details
  cuisine_type: String (required, indexed),
  portion_size: String (e.g., '1 person', '2-3 people'),
  prep_time_minutes: Number (required),
  
  // Dietary & Tags
  dietary_tags: [String] (e.g., ['vegan', 'gluten-free', 'low-carb', 'spicy']),
  allergens: [String],
  ingredients: [String],
  spice_level: String (enum: ['mild', 'medium', 'hot']),
  
  // Images
  images: [{
    path: String (file path),
    is_primary: Boolean (default: false),
    uploaded_at: Date
  }],
  
  // Availability
  is_available: Boolean (default: true),
  availability_schedule: [{
    day: String,
    available: Boolean,
    max_orders: Number
  }],
  threshold: Number (max orders per day),
  current_day_orders: Number (default: 0, reset daily),
  
  // Optional Extras
  optional_extras: [{
    name: String (e.g., 'Extra sauce', 'Add rice'),
    price: Number
  }],
  
  // Stats (computed/cached)
  average_rating: Number (default: 0),
  total_reviews: Number (default: 0),
  total_orders: Number (default: 0),
  view_count: Number (default: 0),
  
  // Status
  is_deleted: Boolean (default: false), // Soft delete
  deleted_at: Date,
  
  created_at: Date (default: now),
  updated_at: Date (default: now)
}
```

### Indexes
- `chef_id`
- `cuisine_type`
- `dietary_tags` (multikey)
- `price`
- `average_rating`
- `is_available`
- `is_deleted`
- Text index on: `name`, `description` (for search)

### Relationships
- References: `users` (chef_id)
- Referenced by: `carts`, `orders`, `reviews`, `eater_profiles` (favorites)

---

## Collection: `carts`

Shopping cart for eaters (temporary storage).

```javascript
{
  _id: ObjectId,
  user_id: ObjectId (required, ref: 'users', unique indexed),
  
  items: [{
    _id: ObjectId,
    meal_id: ObjectId (required, ref: 'meals'),
    chef_id: ObjectId (required, ref: 'users'),
    quantity: Number (required, min: 1),
    price_at_add: Number (snapshot of meal price),
    selected_extras: [{
      name: String,
      price: Number
    }],
    special_instructions: String,
    added_at: Date (default: now)
  }],
  
  // Promo Code
  promo_code: String,
  discount_amount: Number (default: 0),
  
  created_at: Date (default: now),
  updated_at: Date (default: now),
  expires_at: Date (default: now + 7 days) // Auto-cleanup old carts
}
```

### Indexes
- `user_id` (unique)
- `expires_at` (TTL index - auto-delete expired carts)

### Relationships
- References: `users` (user_id), `meals` (items.meal_id)

---

## Collection: `orders`

Order transactions and tracking.

```javascript
{
  _id: ObjectId,
  order_number: String (unique, indexed, e.g., 'SC-20250511-001234'),
  
  // Parties
  eater_id: ObjectId (required, ref: 'users', indexed),
  chef_id: ObjectId (required, ref: 'users', indexed),
  
  // Order Items
  items: [{
    meal_id: ObjectId (ref: 'meals'),
    meal_name: String (snapshot),
    quantity: Number (required),
    unit_price: Number (snapshot of meal price),
    selected_extras: [{
      name: String,
      price: Number
    }],
    special_instructions: String,
    subtotal: Number
  }],
  
  // Pricing
  subtotal: Number (required),
  discount: Number (default: 0),
  promo_code: String,
  tip: Number (default: 0),
  platform_fee: Number,
  total: Number (required),
  
  // Delivery
  delivery_address: {
    street_address: String (required),
    city: String,
    province: String,
    postal_code: String,
    location: {
      type: String (default: 'Point'),
      coordinates: [Number]
    },
    delivery_instructions: String
  },
  delivery_method: String (enum: ['pickup', 'delivery'], default: 'delivery'),
  
  // Status & Tracking
  status: String (required, enum: ['pending', 'confirmed', 'preparing', 'ready_for_pickup', 'out_for_delivery', 'completed', 'cancelled'], default: 'pending'),
  status_history: [{
    status: String,
    timestamp: Date,
    note: String
  }],
  
  // Payment (Dummy for MVP)
  payment_status: String (enum: ['pending', 'paid', 'refunded'], default: 'pending'),
  payment_method: String (enum: ['card', 'wallet', 'eft']),
  payment_transaction_id: String (dummy),
  paid_at: Date,
  
  // Cancellation & Refund
  cancellation_reason: String,
  cancelled_by: ObjectId (ref: 'users'),
  cancelled_at: Date,
  refund_amount: Number,
  refunded_at: Date,
  
  // Timing
  estimated_ready_time: Date,
  confirmed_at: Date,
  completed_at: Date,
  
  created_at: Date (default: now),
  updated_at: Date (default: now)
}
```

### Indexes
- `order_number` (unique)
- `eater_id` + `created_at` (for order history)
- `chef_id` + `created_at` (for chef orders)
- `status`
- `created_at` (descending)

### Relationships
- References: `users` (eater_id, chef_id), `meals` (items.meal_id)
- Referenced by: `reviews`, `notifications`, `chat_messages`

---

## Collection: `reviews`

Reviews and ratings for meals and chefs.

```javascript
{
  _id: ObjectId,
  
  // Type & Target
  review_type: String (required, enum: ['meal', 'chef']),
  meal_id: ObjectId (ref: 'meals', sparse indexed),
  chef_id: ObjectId (required, ref: 'users', indexed),
  
  // Reviewer
  eater_id: ObjectId (required, ref: 'users', indexed),
  order_id: ObjectId (required, ref: 'orders', indexed), // Verified purchase
  
  // Review Content
  rating: Number (required, min: 1, max: 5),
  title: String (max 100 chars),
  comment: String (max 1000 chars),
  
  // Chef Reply
  chef_reply: String (max 500 chars),
  chef_replied_at: Date,
  
  // Moderation
  is_flagged: Boolean (default: false),
  flag_reason: String,
  flagged_by: ObjectId (ref: 'users'),
  flagged_at: Date,
  is_deleted: Boolean (default: false),
  deleted_by: ObjectId (ref: 'users'),
  deleted_reason: String,
  
  created_at: Date (default: now),
  updated_at: Date (default: now)
}
```

### Indexes
- `meal_id` + `created_at`
- `chef_id` + `created_at`
- `eater_id`
- `order_id` (to prevent duplicate reviews)
- `is_flagged`
- `rating`
- Compound: `order_id` + `eater_id` (unique - one review per order)

### Relationships
- References: `users` (eater_id, chef_id), `meals` (meal_id), `orders` (order_id)

---

## Collection: `notifications`

User notifications (in-app and email).

```javascript
{
  _id: ObjectId,
  user_id: ObjectId (required, ref: 'users', indexed),
  
  // Notification Content
  type: String (required, enum: ['order_update', 'new_order', 'chef_approved', 'chef_rejected', 'new_review', 'payment_received', 'system'], indexed),
  title: String (required),
  message: String (required),
  
  // Related Data
  related_order_id: ObjectId (ref: 'orders'),
  related_user_id: ObjectId (ref: 'users'),
  action_url: String, // Deep link or URL
  
  // Status
  is_read: Boolean (default: false, indexed),
  read_at: Date,
  
  // Delivery Channels
  sent_via_websocket: Boolean (default: false),
  sent_via_email: Boolean (default: false),
  email_sent_at: Date,
  
  created_at: Date (default: now),
  expires_at: Date (default: now + 30 days) // TTL for cleanup
}
```

### Indexes
- `user_id` + `created_at` (descending)
- `user_id` + `is_read`
- `type`
- `expires_at` (TTL index)

### Relationships
- References: `users` (user_id), `orders` (related_order_id)

---

## Collection: `chat_messages`

In-app chat between eaters and chefs per order.

```javascript
{
  _id: ObjectId,
  order_id: ObjectId (required, ref: 'orders', indexed),
  
  // Participants
  sender_id: ObjectId (required, ref: 'users', indexed),
  recipient_id: ObjectId (required, ref: 'users'),
  
  // Message
  message: String (required, max 1000 chars),
  message_type: String (enum: ['text', 'system'], default: 'text'),
  
  // Status
  is_read: Boolean (default: false),
  read_at: Date,
  
  created_at: Date (default: now)
}
```

### Indexes
- `order_id` + `created_at`
- `sender_id`
- `recipient_id`
- Compound: `order_id` + `is_read` (for unread count)

### Relationships
- References: `orders` (order_id), `users` (sender_id, recipient_id)

---

## Collection: `promo_codes`

Promotional discount codes.

```javascript
{
  _id: ObjectId,
  code: String (required, unique, uppercase, indexed),
  
  // Discount
  discount_type: String (enum: ['percentage', 'fixed'], required),
  discount_value: Number (required, min: 0),
  max_discount_amount: Number, // For percentage type
  min_order_amount: Number (default: 0),
  
  // Validity
  is_active: Boolean (default: true),
  start_date: Date (required),
  end_date: Date (required),
  
  // Usage Limits
  max_uses: Number, // null = unlimited
  current_uses: Number (default: 0),
  max_uses_per_user: Number (default: 1),
  
  // Restrictions
  applicable_to: String (enum: ['all', 'specific_chefs', 'first_order'], default: 'all'),
  chef_ids: [ObjectId] (ref: 'users'),
  
  // Tracking
  used_by: [{
    user_id: ObjectId (ref: 'users'),
    order_id: ObjectId (ref: 'orders'),
    used_at: Date
  }],
  
  created_by: ObjectId (ref: 'users'), // Admin
  created_at: Date (default: now),
  updated_at: Date (default: now)
}
```

### Indexes
- `code` (unique)
- `is_active` + `start_date` + `end_date`
- `end_date` (for cleanup queries)

### Relationships
- References: `users` (chef_ids, created_by), `orders` (used_by.order_id)

---

## Collection: `admin_logs`

Audit trail for admin actions.

```javascript
{
  _id: ObjectId,
  admin_id: ObjectId (required, ref: 'users', indexed),
  
  action: String (required, indexed), // e.g., 'chef_approved', 'user_suspended', 'review_deleted'
  target_type: String (enum: ['user', 'chef', 'order', 'review', 'meal']),
  target_id: ObjectId,
  
  details: Object, // Flexible structure for additional context
  ip_address: String,
  user_agent: String,
  
  created_at: Date (default: now)
}
```

### Indexes
- `admin_id` + `created_at` (descending)
- `action`
- `target_type` + `target_id`
- `created_at` (for cleanup/archival)

### Relationships
- References: `users` (admin_id)

---

## Database Relationships Diagram

```
users (1)
  ├─→ chef_profiles (1:1 - user_id)
  ├─→ eater_profiles (1:1 - user_id)
  ├─→ meals (1:N - chef_id)
  ├─→ carts (1:1 - user_id)
  ├─→ orders (1:N - eater_id, chef_id)
  ├─→ reviews (1:N - eater_id, chef_id)
  ├─→ notifications (1:N - user_id)
  ├─→ chat_messages (1:N - sender_id, recipient_id)
  └─→ admin_logs (1:N - admin_id)

meals (1)
  ├─→ carts (1:N - meal_id)
  ├─→ orders (1:N - meal_id)
  └─→ reviews (1:N - meal_id)

orders (1)
  ├─→ reviews (1:N - order_id)
  ├─→ notifications (1:N - related_order_id)
  └─→ chat_messages (1:N - order_id)
```

---

## Implementation Notes

### Geospatial Queries
- Chef locations and delivery addresses use GeoJSON Point format
- Use 2dsphere indexes for location-based searches
- Example: Find chefs within 5km radius of user location

### Text Search
- Meals collection has text indexes on `name` and `description`
- Enables full-text search for meal discovery

### TTL Indexes
- `carts.expires_at` - Auto-delete expired carts after 7 days
- `notifications.expires_at` - Auto-delete old notifications after 30 days

### Soft Deletes
- Meals use `is_deleted` flag instead of actual deletion
- Preserves order history and referential integrity

### Data Consistency
- Use transactions for critical operations (e.g., checkout, order creation)
- Update cached statistics (ratings, totals) asynchronously

### Security Considerations
- Never expose password hashes in API responses
- Hash all tokens (email verification, password reset) before storage
- Validate and sanitize all user input
- Use role-based access control for all operations

