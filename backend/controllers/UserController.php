<?php
require_once __DIR__ . '/../middleware/AuthMiddleware.php';

class UserController
{
    private $userModel;
    private $auth;

    public function __construct()
    {
        require_once __DIR__ . '/../models/User.php';
        $this->userModel = new User();
        $this->auth = new AuthMiddleware();
    }

    private function sendResponse($data, $statusCode = 200)
    {
        http_response_code($statusCode);
        header('Content-Type: application/json');
        echo json_encode(['status' => 'success', 'data' => $data]);
        exit;
    }

    private function sendError($message, $code = 500)
    {
        http_response_code($code);
        header('Content-Type: application/json');
        echo json_encode(['status' => 'error', 'message' => $message]);
        exit;
    }

    private function ensureAdmin($userId)
    {
        $user = $this->userModel->findById($userId);
        if (!$user || ($user['role'] ?? 'user') !== 'admin') {
            $this->sendError('Admin privileges required', 403);
        }
    }

    public function listUsers()
    {
        $userId = $this->auth->authenticate();
        $this->ensureAdmin($userId);
        $users = $this->userModel->getAll();
        $this->sendResponse($users);
    }

    public function updateUserRole($id, $data)
    {
        $userId = $this->auth->authenticate();
        $this->ensureAdmin($userId);

        $role = $data['role'] ?? null;
        if (!$role) {
            $this->sendError('Role is required', 400);
        }

        $updated = $this->userModel->updateRole($id, $role);
        if ($updated) {
            $this->sendResponse(['message' => 'Role updated']);
        } else {
            $this->sendError('Failed to update role', 500);
        }
    }
}

?>