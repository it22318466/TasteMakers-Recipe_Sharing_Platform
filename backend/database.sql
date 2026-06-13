-- Create the database
CREATE DATABASE IF NOT EXISTS tastemakers;
USE tastemakers;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Recipes table
CREATE TABLE IF NOT EXISTS recipes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    ingredients TEXT NOT NULL,
    instructions TEXT NOT NULL,
    prep_time INT DEFAULT 0 COMMENT 'in minutes',
    cook_time INT DEFAULT 0 COMMENT 'in minutes',
    servings INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Create an index for better performance on user_id
CREATE INDEX idx_recipes_user_id ON recipes(user_id);

-- Insert sample data (optional)
-- Password for both users is 'password123'
-- Password for both users is 'password123' (hash shown)
-- Create a regular user and an admin user
INSERT INTO users (username, email, password, role) VALUES 
('chefjohn', 'john@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
('masterchef', 'chef@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Insert sample recipes
INSERT INTO recipes (user_id, title, description, ingredients, instructions, prep_time, cook_time, servings) VALUES
(1, 'Classic Margherita Pizza', 'A simple and delicious Italian classic', 'Dough, Tomato sauce, Mozzarella, Basil, Olive oil', '1. Roll out the dough\n2. Spread tomato sauce\n3. Add mozzarella\n4. Bake at 475°F for 12-15 minutes\n5. Add fresh basil and drizzle with olive oil', 30, 15, 4),
(2, 'Chocolate Chip Cookies', 'Soft and chewy cookies with chocolate chips', 'Flour, Butter, Sugar, Eggs, Chocolate chips, Vanilla extract, Baking soda, Salt', '1. Cream butter and sugars\n2. Add eggs and vanilla\n3. Mix dry ingredients\n4. Combine and add chocolate chips\n5. Bake at 375°F for 9-11 minutes', 15, 10, 24);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Recipe Categories (many-to-many relationship)
CREATE TABLE IF NOT EXISTS recipe_categories (
    recipe_id INT NOT NULL,
    category_id INT NOT NULL,
    PRIMARY KEY (recipe_id, category_id),
    FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- Insert some default categories
INSERT INTO categories (name, slug) VALUES 
('Breakfast', 'breakfast'),
('Lunch', 'lunch'),
('Dinner', 'dinner'),
('Dessert', 'dessert'),
('Vegetarian', 'vegetarian'),
('Vegan', 'vegan'),
('Gluten-Free', 'gluten-free');

-- Ratings table
CREATE TABLE IF NOT EXISTS ratings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    recipe_id INT NOT NULL,
    user_id INT NOT NULL,
    rating TINYINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_rating (recipe_id, user_id)
);

-- Comments table
CREATE TABLE IF NOT EXISTS comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    recipe_id INT NOT NULL,
    user_id INT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Add average_rating column to recipes table
ALTER TABLE recipes 
ADD COLUMN average_rating DECIMAL(3,2) DEFAULT 0.00,
ADD COLUMN rating_count INT DEFAULT 0;

ALTER TABLE recipes 
ADD COLUMN image_url VARCHAR(255) DEFAULT NULL AFTER user_id;
