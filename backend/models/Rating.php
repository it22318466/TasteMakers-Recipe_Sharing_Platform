<?php
require_once 'Model.php';

class Rating extends Model {
    protected $table = 'ratings';

    public function rate($recipeId, $userId, $rating) {
        // Check if user has already rated
        $existing = $this->db->prepare("
            SELECT id FROM {$this->table} 
            WHERE recipe_id = ? AND user_id = ?
        ");
        $existing->execute([$recipeId, $userId]);
        
        if ($existing->fetch()) {
            // Update existing rating
            $stmt = $this->db->prepare("
                UPDATE {$this->table} 
                SET rating = ?, updated_at = NOW() 
                WHERE recipe_id = ? AND user_id = ?
            ");
            $result = $stmt->execute([$rating, $recipeId, $userId]);
        } else {
            // Insert new rating
            $stmt = $this->db->prepare("
                INSERT INTO {$this->table} 
                (recipe_id, user_id, rating) 
                VALUES (?, ?, ?)
            ");
            $result = $stmt->execute([$recipeId, $userId, $rating]);
        }
        
        if ($result) {
            $this->updateRecipeRating($recipeId);
            return true;
        }
        
        return false;
    }
    
    public function getUserRating($recipeId, $userId) {
        $stmt = $this->db->prepare("
            SELECT rating FROM {$this->table} 
            WHERE recipe_id = ? AND user_id = ?
        ");
        $stmt->execute([$recipeId, $userId]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return $result ? $result['rating'] : 0;
    }
    
    public function getRecipeRatings($recipeId) {
        $stmt = $this->db->prepare("
            SELECT 
                COUNT(*) as total_ratings,
                AVG(rating) as average_rating
            FROM {$this->table} 
            WHERE recipe_id = ?
        ");
        $stmt->execute([$recipeId]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    
    private function updateRecipeRating($recipeId) {
        $ratings = $this->getRecipeRatings($recipeId);
        
        $stmt = $this->db->prepare("
            UPDATE recipes 
            SET 
                average_rating = ?,
                rating_count = ?
            WHERE id = ?
        ");
        
        $stmt->execute([
            $ratings['average_rating'],
            $ratings['total_ratings'],
            $recipeId
        ]);
    }
}