<?php
require_once 'Model.php';

class Comment extends Model {
    protected $table = 'comments';

    public function getRecipeComments($recipeId) {
        $query = "
            SELECT c.*, u.username, u.email 
            FROM {$this->table} c
            JOIN users u ON c.user_id = u.id
            WHERE c.recipe_id = ?
            ORDER BY c.created_at DESC
        ";
        
        $stmt = $this->db->prepare($query);
        $stmt->execute([$recipeId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function addComment($recipeId, $userId, $content) {
        $query = "
            INSERT INTO {$this->table} 
            (recipe_id, user_id, content) 
            VALUES (?, ?, ?)
        ";
        
        $stmt = $this->db->prepare($query);
        return $stmt->execute([$recipeId, $userId, $content]);
    }

    public function updateComment($commentId, $userId, $content) {
        $query = "
            UPDATE {$this->table} 
            SET content = ?, updated_at = NOW()
            WHERE id = ? AND user_id = ?
        ";
        
        $stmt = $this->db->prepare($query);
        return $stmt->execute([$content, $commentId, $userId]);
    }

    public function deleteComment($commentId, $userId) {
        // Allow admins to delete any comment
        $query = "DELETE FROM {$this->table} WHERE id = ?";
        $params = [$commentId];
        
        // If not admin, only allow deleting own comments
        if (!$this->isAdmin($userId)) {
            $query .= " AND user_id = ?";
            $params[] = $userId;
        }
        
        $stmt = $this->db->prepare($query);
        return $stmt->execute($params);
    }
    
    private function isAdmin($userId) {
        // Implement admin check based on your user roles
        // This is a placeholder - implement according to your auth system
        return false;
    }
}