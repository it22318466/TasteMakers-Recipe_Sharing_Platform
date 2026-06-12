<?php
require_once 'Model.php';

class Category extends Model {
    protected $table = 'categories';

    public function __construct() {
        parent::__construct();
    }

    public function getAll() {
        $query = "SELECT * FROM " . $this->table . " ORDER BY name";
        $stmt = $this->db->query($query);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getRecipeCategories($recipeId) {
        $query = "SELECT c.* FROM categories c
                 JOIN recipe_categories rc ON c.id = rc.category_id
                 WHERE rc.recipe_id = :recipe_id";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(':recipe_id', $recipeId);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function updateRecipeCategories($recipeId, $categoryIds) {
        // First, remove existing categories
        $this->db->prepare("DELETE FROM recipe_categories WHERE recipe_id = ?")
                ->execute([$recipeId]);
        
        // Add new categories
        $query = "INSERT INTO recipe_categories (recipe_id, category_id) VALUES (?, ?)";
        $stmt = $this->db->prepare($query);
        
        foreach ($categoryIds as $categoryId) {
            $stmt->execute([$recipeId, $categoryId]);
        }
        
        return true;
    }
}