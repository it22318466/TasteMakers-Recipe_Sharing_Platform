<?php
// controllers/RecipeController.php

if (!class_exists('RecipeController')) {
    class RecipeController
    {
        private $db;

        private $ratingModel;
        private $commentModel;

        public function __construct()
        {
            try {
                // Initialize database connection
                $this->db = new PDO(
                    'mysql:host=' . getenv('DB_HOST') . ';dbname=' . getenv('DB_NAME'),
                    getenv('DB_USER'),
                    getenv('DB_PASS')
                );
                $this->db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

                // Initialize models
                require_once __DIR__ . '/../models/Rating.php';
                require_once __DIR__ . '/../models/Comment.php';
                $this->ratingModel = new Rating();
                $this->commentModel = new Comment();

            } catch (PDOException $e) {
                $this->sendError('Database connection failed: ' . $e->getMessage());
            }
        }

        public function getAllRecipes()
        {
            try {
                $stmt = $this->db->query('
                SELECT r.*, u.username as author 
                FROM recipes r 
                LEFT JOIN users u ON r.user_id = u.id
                ORDER BY r.created_at DESC
            ');
                $recipes = $stmt->fetchAll(PDO::FETCH_ASSOC);

                $this->sendResponse($recipes);
            } catch (PDOException $e) {
                $this->sendError('Failed to fetch recipes: ' . $e->getMessage());
            }
        }

        public function createRecipe($data)
        {
            try {
                $auth = new AuthMiddleware();
                $userId = $auth->authenticate();

                // Validate required fields
                $required = ['title', 'ingredients', 'instructions'];
                foreach ($required as $field) {
                    if (empty($data[$field])) {
                        $this->sendError("$field is required", 400);
                        return;
                    }
                }

                require_once __DIR__ . '/../models/Recipe.php';
                $recipeModel = new Recipe();

                // Prepare recipe data
                $recipeData = [
                    'user_id' => $userId,
                    'title' => $data['title'],
                    'description' => $data['description'] ?? '',
                    'ingredients' => is_array($data['ingredients']) ?
                        implode("\n", $data['ingredients']) : $data['ingredients'],
                    'instructions' => $data['instructions'],
                    'prep_time' => isset($data['prep_time']) ? (int) $data['prep_time'] : 0,
                    'cook_time' => isset($data['cook_time']) ? (int) $data['cook_time'] : 0,
                    'servings' => isset($data['servings']) ? (int) $data['servings'] : 1,
                    'categories' => $data['categories'] ?? []
                ];

                $recipeId = $recipeModel->createWithCategories($recipeData);

                if ($recipeId) {
                    return $this->getRecipe($recipeId);
                } else {
                    throw new Exception('Failed to create recipe');
                }
            } catch (PDOException $e) {
                error_log("Database error in createRecipe: " . $e->getMessage());
                $this->sendError('Failed to create recipe: ' . $e->getMessage());
            } catch (Exception $e) {
                error_log("Error in createRecipe: " . $e->getMessage());
                $this->sendError($e->getMessage());
            }
        }

        public function updateRecipe($recipeId, $data)
        {
            try {
                $auth = new AuthMiddleware();
                $userId = $auth->authenticate();

                require_once __DIR__ . '/../models/Recipe.php';
                require_once __DIR__ . '/../models/User.php';
                $recipeModel = new Recipe();
                $recipe = $recipeModel->findById($recipeId);

                if (!$recipe) {
                    $this->sendError('Recipe not found', 404);
                    return;
                }

                $userModel = new User();
                $user = $userModel->findById($userId);
                if (!$user) {
                    $this->sendError('User not found', 404);
                    return;
                }

                if ($recipe['user_id'] != $userId && ($user['role'] ?? 'user') !== 'admin') {
                    $this->sendError('Not authorized to update this recipe', 403);
                    return;
                }

                // Validate required fields for update
                $required = ['title', 'ingredients', 'instructions'];
                foreach ($required as $field) {
                    if (empty($data[$field])) {
                        $this->sendError("{$field} is required", 400);
                        return;
                    }
                }

                $recipeData = [
                    'title' => $data['title'],
                    'description' => $data['description'] ?? '',
                    'ingredients' => is_array($data['ingredients']) ? implode("\n", $data['ingredients']) : $data['ingredients'],
                    'instructions' => $data['instructions'],
                    'prep_time' => isset($data['prep_time']) ? (int) $data['prep_time'] : 0,
                    'cook_time' => isset($data['cook_time']) ? (int) $data['cook_time'] : 0,
                    'servings' => isset($data['servings']) ? (int) $data['servings'] : 1,
                    'categories' => $data['categories'] ?? []
                ];

                if ($recipeModel->updateWithCategories($recipeId, $recipeData)) {
                    return $this->getRecipe($recipeId);
                }

                throw new Exception('Failed to update recipe');
            } catch (PDOException $e) {
                error_log("Database error in updateRecipe: " . $e->getMessage());
                $this->sendError('Failed to update recipe: ' . $e->getMessage());
            } catch (Exception $e) {
                error_log("Error in updateRecipe: " . $e->getMessage());
                $this->sendError($e->getMessage());
            }
        }

        public function getRecipe($id)
        {
            try {
                require_once __DIR__ . '/../models/Recipe.php';
                $recipeModel = new Recipe();

                $recipe = $recipeModel->getWithCategories($id);

                if ($recipe) {
                    $this->sendResponse($recipe);
                } else {
                    $this->sendError('Recipe not found', 404);
                }
            } catch (PDOException $e) {
                error_log("Database error in getRecipe: " . $e->getMessage());
                $this->sendError('Failed to fetch recipe: ' . $e->getMessage());
            }
        }

        private function createDefaultUser()
        {
            try {
                require_once __DIR__ . '/../models/User.php';
                $userModel = new User();

                $defaultUser = [
                    'username' => 'default_user_' . uniqid(), // Ensure unique username
                    'email' => 'default_' . uniqid() . '@example.com', // Ensure unique email
                    'password' => 'defaultpass123'  // This will be hashed in the User model
                ];

                $userId = $userModel->create($defaultUser);

                if (!$userId) {
                    throw new Exception('Failed to create default user');
                }

                return $userId;
            } catch (PDOException $e) {
                error_log("Failed to create default user: " . $e->getMessage());
                throw $e;
            }
        }

        private function sendResponse($data, $statusCode = 200)
        {
            http_response_code($statusCode);
            header('Content-Type: application/json');
            echo json_encode([
                'status' => 'success',
                'data' => $data
            ]);
            exit;
        }

        private function sendError($message, $code = 500)
        {
            http_response_code($code);
            header('Content-Type: application/json');
            echo json_encode([
                'status' => 'error',
                'message' => $message
            ]);
            exit;
        }

        public function searchRecipes()
        {
            try {
                $query = $_GET['q'] ?? '';
                $filters = [
                    'category' => $_GET['category'] ?? null,
                    'max_prep_time' => $_GET['max_prep_time'] ?? null,
                    'max_cook_time' => $_GET['max_cook_time'] ?? null,
                    'sort' => $_GET['sort'] ?? 'newest',
                    'page' => $_GET['page'] ?? 1,
                    'per_page' => $_GET['per_page'] ?? 10
                ];

                require_once __DIR__ . '/../models/Recipe.php';
                $recipeModel = new Recipe();

                $recipes = $recipeModel->search($query, $filters);
                $this->sendResponse($recipes);
            } catch (PDOException $e) {
                error_log("Database error in searchRecipes: " . $e->getMessage());
                $this->sendError('Failed to search recipes: ' . $e->getMessage());
            }
        }

        public function rateRecipe($recipeId, $data)
        {
            try {
                $auth = new AuthMiddleware();
                $userId = $auth->authenticate();

                $rating = (int) ($data['rating'] ?? 0);

                if ($rating < 1 || $rating > 5) {
                    $this->sendError('Rating must be between 1 and 5', 400);
                    return;
                }

                if ($this->ratingModel->rate($recipeId, $userId, $rating)) {
                    $this->sendResponse(['message' => 'Recipe rated successfully']);
                } else {
                    throw new Exception('Failed to rate recipe');
                }
            } catch (PDOException $e) {
                error_log("Database error in rateRecipe: " . $e->getMessage());
                $this->sendError('Failed to rate recipe: ' . $e->getMessage());
            } catch (Exception $e) {
                $this->sendError($e->getMessage());
            }
        }
        public function getRecipeComments($recipeId)
        {
            try {
                $comments = $this->commentModel->getRecipeComments($recipeId);
                $this->sendResponse($comments);
            } catch (PDOException $e) {
                error_log("Database error in getRecipeComments: " . $e->getMessage());
                $this->sendError('Failed to fetch comments: ' . $e->getMessage());
            }
        }
        public function addComment($recipeId, $data)
        {
            try {
                $auth = new AuthMiddleware();
                $userId = $auth->authenticate();

                if (empty($data['content'])) {
                    $this->sendError('Comment content is required', 400);
                    return;
                }

                if ($this->commentModel->addComment($recipeId, $userId, $data['content'])) {
                    $this->sendResponse(['message' => 'Comment added successfully']);
                } else {
                    throw new Exception('Failed to add comment');
                }
            } catch (PDOException $e) {
                error_log("Database error in addComment: " . $e->getMessage());
                $this->sendError('Failed to add comment: ' . $e->getMessage());
            } catch (Exception $e) {
                $this->sendError($e->getMessage());
            }
        }

        public function uploadRecipeImage($recipeId)
        {
            try {
                $auth = new AuthMiddleware();
                $userId = $auth->authenticate();

                // Verify recipe exists and belongs to user
                require_once __DIR__ . '/../models/Recipe.php';
                require_once __DIR__ . '/../models/User.php';
                $recipeModel = new Recipe();
                $recipe = $recipeModel->findById($recipeId);

                if (!$recipe) {
                    $this->sendError('Recipe not found', 404);
                    return;
                }

                $userModel = new User();
                $user = $userModel->findById($userId);
                if (!$user) {
                    $this->sendError('User not found', 404);
                    return;
                }

                if ($recipe['user_id'] != $userId && ($user['role'] ?? 'user') !== 'admin') {
                    $this->sendError('Not authorized to update this recipe', 403);
                    return;
                }

                // Check if file was uploaded
                if (!isset($_FILES['image']) || $_FILES['image']['error'] !== UPLOAD_ERR_OK) {
                    $this->sendError('No file uploaded or upload error', 400);
                    return;
                }

                $file = $_FILES['image'];

                // Validate file type by extension
                $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
                $allowedExtensions = ['jpg', 'jpeg', 'png', 'gif'];

                if (!in_array($extension, $allowedExtensions)) {
                    $this->sendError('Only JPG, PNG, and GIF images are allowed', 400);
                    return;
                }

                // Generate unique filename
                $filename = uniqid('recipe_') . '.' . $extension;
                $uploadPath = __DIR__ . '/../uploads/recipes/' . $filename;

                // Move uploaded file
                if (move_uploaded_file($file['tmp_name'], $uploadPath)) {
                    // Update recipe with image URL
                    $imageUrl = '/uploads/recipes/' . $filename;
                    $stmt = $this->db->prepare("
                UPDATE recipes 
                SET image_url = ? 
                WHERE id = ?
            ");

                    if ($stmt->execute([$imageUrl, $recipeId])) {
                        $this->sendResponse([
                            'message' => 'Image uploaded successfully',
                            'imageUrl' => $imageUrl
                        ]);
                    } else {
                        // Clean up the uploaded file if database update fails
                        unlink($uploadPath);
                        throw new Exception('Failed to update recipe with image');
                    }
                } else {
                    throw new Exception('Failed to move uploaded file');
                }
            } catch (PDOException $e) {
                error_log("Database error in uploadRecipeImage: " . $e->getMessage());
                $this->sendError('Failed to upload image: ' . $e->getMessage());
            } catch (Exception $e) {
                $this->sendError($e->getMessage());
            }
        }
    }
}