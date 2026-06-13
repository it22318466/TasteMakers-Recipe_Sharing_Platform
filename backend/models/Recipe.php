<?php
require_once 'Model.php';
require_once 'Category.php';

class Recipe extends Model
{
    protected $table = 'recipes';

    public function __construct()
    {
        parent::__construct();
    }

    public function create($data)
    {
        $query = "INSERT INTO " . $this->table . " 
                  (user_id, title, description, ingredients, instructions, prep_time, cook_time, servings, created_at) 
                  VALUES (:user_id, :title, :description, :ingredients, :instructions, :prep_time, :cook_time, :servings, NOW())";

        $stmt = $this->db->prepare($query);

        // Sanitize data
        $user_id = htmlspecialchars(strip_tags($data['user_id']));
        $title = htmlspecialchars(strip_tags($data['title']));
        $description = htmlspecialchars(strip_tags($data['description']));
        $ingredients = htmlspecialchars(strip_tags($data['ingredients']));
        $instructions = $data['instructions'];
        $prep_time = isset($data['prep_time']) ? (int) $data['prep_time'] : 0;
        $cook_time = isset($data['cook_time']) ? (int) $data['cook_time'] : 0;
        $servings = isset($data['servings']) ? (int) $data['servings'] : 1;

        // Bind values
        $stmt->bindParam(":user_id", $user_id);
        $stmt->bindParam(":title", $title);
        $stmt->bindParam(":description", $description);
        $stmt->bindParam(":ingredients", $ingredients);
        $stmt->bindParam(":instructions", $instructions);
        $stmt->bindParam(":prep_time", $prep_time);
        $stmt->bindParam(":cook_time", $cook_time);
        $stmt->bindParam(":servings", $servings);

        if ($stmt->execute()) {
            return $this->db->lastInsertId();
        }

        return false;
    }

    public function findAll()
    {
        $query = "SELECT r.*, u.username as author 
                 FROM " . $this->table . " r 
                 JOIN users u ON r.user_id = u.id 
                 ORDER BY r.created_at DESC";
        $stmt = $this->db->prepare($query);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function findById($id)
    {
        $query = "SELECT r.*, u.username as author 
                 FROM " . $this->table . " r 
                 JOIN users u ON r.user_id = u.id 
                 WHERE r.id = :id LIMIT 1";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(":id", $id);
        $stmt->execute();

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function findByUserId($user_id)
    {
        $query = "SELECT * FROM " . $this->table . " WHERE user_id = :user_id ORDER BY created_at DESC";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(":user_id", $user_id);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // In Recipe.php
    public function createWithCategories($data)
    {
        $this->db->beginTransaction();

        try {
            // First, create the recipe
            $recipeId = $this->create($data);

            if ($recipeId && !empty($data['categories'])) {
                // Add categories
                $query = "INSERT INTO recipe_categories (recipe_id, category_id) VALUES (?, ?)";
                $stmt = $this->db->prepare($query);

                foreach ($data['categories'] as $categoryId) {
                    $stmt->execute([$recipeId, $categoryId]);
                }
            }

            $this->db->commit();
            return $recipeId;
        } catch (Exception $e) {
            $this->db->rollBack();
            error_log("Error creating recipe with categories: " . $e->getMessage());
            return false;
        }
    }

    public function getWithCategories($id)
    {
        $recipe = $this->findById($id);

        if ($recipe) {
            $categoryModel = new Category();
            $recipe['categories'] = $categoryModel->getRecipeCategories($id);
        }

        return $recipe;
    }

    public function update($id, $data)
    {
        $query = "UPDATE " . $this->table . " SET 
                  title = :title, 
                  description = :description, 
                  ingredients = :ingredients, 
                  instructions = :instructions,
                  prep_time = :prep_time, 
                  cook_time = :cook_time, 
                  servings = :servings, 
                  updated_at = NOW()
                  WHERE id = :id";

        $stmt = $this->db->prepare($query);

        $title = htmlspecialchars(strip_tags($data['title']));
        $description = htmlspecialchars(strip_tags($data['description']));
        $ingredients = htmlspecialchars(strip_tags($data['ingredients']));
        $instructions = $data['instructions'];
        $prep_time = isset($data['prep_time']) ? (int) $data['prep_time'] : 0;
        $cook_time = isset($data['cook_time']) ? (int) $data['cook_time'] : 0;
        $servings = isset($data['servings']) ? (int) $data['servings'] : 1;

        $stmt->bindParam(':title', $title);
        $stmt->bindParam(':description', $description);
        $stmt->bindParam(':ingredients', $ingredients);
        $stmt->bindParam(':instructions', $instructions);
        $stmt->bindParam(':prep_time', $prep_time);
        $stmt->bindParam(':cook_time', $cook_time);
        $stmt->bindParam(':servings', $servings);
        $stmt->bindParam(':id', $id, PDO::PARAM_INT);

        return $stmt->execute();
    }

    public function updateWithCategories($id, $data)
    {
        $this->db->beginTransaction();

        try {
            $this->update($id, $data);

            if (isset($data['categories'])) {
                $categoryModel = new Category();
                $categoryModel->updateRecipeCategories($id, $data['categories']);
            }

            $this->db->commit();
            return true;
        } catch (Exception $e) {
            $this->db->rollBack();
            error_log("Error updating recipe with categories: " . $e->getMessage());
            return false;
        }
    }

    public function search($query, $filters = [])
    {
        $sql = "SELECT r.*, u.username as author 
            FROM recipes r 
            LEFT JOIN users u ON r.user_id = u.id
            WHERE 1=1";

        $params = [];

        // Search in title, description, ingredients, or instructions
        if (!empty($query)) {
            $sql .= " AND (r.title LIKE :query 
                      OR r.description LIKE :query 
                      OR r.ingredients LIKE :query 
                      OR r.instructions LIKE :query)";
            $params[':query'] = "%$query%";
        }

        // Filter by category
        if (!empty($filters['category'])) {
            $sql .= " AND r.id IN (
                    SELECT rc.recipe_id 
                    FROM recipe_categories rc 
                    JOIN categories c ON rc.category_id = c.id 
                    WHERE c.slug = :category
                 )";
            $params[':category'] = $filters['category'];
        }

        // Filter by prep time
        if (!empty($filters['max_prep_time'])) {
            $sql .= " AND r.prep_time <= :max_prep_time";
            $params[':max_prep_time'] = (int) $filters['max_prep_time'];
        }

        // Filter by cook time
        if (!empty($filters['max_cook_time'])) {
            $sql .= " AND r.cook_time <= :max_cook_time";
            $params[':max_cook_time'] = (int) $filters['max_cook_time'];
        }

        // Order by
        $orderBy = 'r.created_at DESC';
        if (!empty($filters['sort'])) {
            $validSorts = ['newest', 'oldest', 'prep_time_asc', 'prep_time_desc'];
            if (in_array($filters['sort'], $validSorts)) {
                switch ($filters['sort']) {
                    case 'newest':
                        $orderBy = 'r.created_at DESC';
                        break;
                    case 'oldest':
                        $orderBy = 'r.created_at ASC';
                        break;
                    case 'prep_time_asc':
                        $orderBy = 'r.prep_time ASC';
                        break;
                    case 'prep_time_desc':
                        $orderBy = 'r.prep_time DESC';
                        break;
                }
            }
        }

        $sql .= " ORDER BY $orderBy";

        // Pagination
        $page = max(1, (int) ($filters['page'] ?? 1));
        $perPage = max(1, (int) ($filters['per_page'] ?? 10));
        $offset = ($page - 1) * $perPage;

        $sql .= " LIMIT :offset, :per_page";
        $params[':offset'] = $offset;
        $params[':per_page'] = $perPage;

        $stmt = $this->db->prepare($sql);

        // Bind parameters
        foreach ($params as $key => $value) {
            $paramType = is_int($value) ? PDO::PARAM_INT : PDO::PARAM_STR;
            $stmt->bindValue($key, $value, $paramType);
        }

        $stmt->execute();
        $recipes = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get categories for each recipe
        $categoryModel = new Category();
        foreach ($recipes as &$recipe) {
            $recipe['categories'] = $categoryModel->getRecipeCategories($recipe['id']);
        }

        return $recipes;
    }

}
?>