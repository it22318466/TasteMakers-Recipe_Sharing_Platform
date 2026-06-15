<?php
// router.php

// Enable CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Error reporting for development
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Set default headers first
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Error handler function
function handleError($errno, $errstr, $errfile, $errline)
{
    $error_message = "Error [$errno] $errstr in $errfile on line $errline";
    error_log($error_message);

    if (PHP_SAPI !== 'cli') {
        http_response_code(500);
        header('Content-Type: application/json');
        echo json_encode([
            'status' => 'error',
            'error' => 'Internal Server Error',
            'message' => $errstr,
            'file' => $errfile,
            'line' => $errline,
            'type' => 'Error',
            'code' => $errno
        ]);
    } else {
        echo "$error_message\n";
    }

    // Don't execute PHP internal error handler
    return true;
}

// Set error handler
set_error_handler('handleError');

// Set exception handler
set_exception_handler(function ($e) {
    $error_message = "Uncaught Exception: " . $e->getMessage() . " in " . $e->getFile() . " on line " . $e->getLine();
    error_log($error_message . "\n" . $e->getTraceAsString());

    if (PHP_SAPI !== 'cli') {
        http_response_code(500);
        header('Content-Type: application/json');
        echo json_encode([
            'status' => 'error',
            'error' => 'Internal Server Error',
            'message' => $e->getMessage(),
            'file' => $e->getFile(),
            'line' => $e->getLine(),
            'type' => get_class($e),
            'trace' => $e->getTrace()
        ]);
    } else {
        echo "$error_message\n";
        echo $e->getTraceAsString() . "\n";
    }

    exit(1);
});

// Enable error reporting
error_reporting(E_ALL);
ini_set('display_errors', '1');
ini_set('log_errors', '1');
ini_set('error_log', __DIR__ . '/../logs/php_errors.log');

// Create logs directory if it doesn't exist
if (!is_dir(__DIR__ . '/../logs')) {
    mkdir(__DIR__ . '/../logs', 0777, true);
}

// Get the request path
$request_uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$base_path = '/api';
$endpoint = str_replace($base_path, '', $request_uri);
$endpoint = rtrim($endpoint, '/');
$endpoint = $endpoint === '' ? '/' : $endpoint;

// Debug output
error_log("Request Method: " . $_SERVER['REQUEST_METHOD']);
error_log("Request URI: " . $_SERVER['REQUEST_URI']);
error_log("Endpoint: " . $endpoint);

// Include controllers
require_once 'controllers/AuthController.php';
require_once 'middleware/AuthMiddleware.php';

$authController = new AuthController();
$auth = new AuthMiddleware();

// Public routes (no authentication required)
$publicRoutes = ['/login', '/register', '/', '/test-db'];

// Handle test-db endpoint first since it's public
if ($endpoint === '/test-db') {
    try {
        require_once 'config/Database.php';
        $database = new Database();
        $db = $database->getConnection();

        // Test query
        $stmt = $db->query('SELECT 1 as test');
        $result = $stmt->fetch(PDO::FETCH_ASSOC);

        echo json_encode([
            'status' => 'success',
            'database' => 'Connection successful',
            'test_query' => $result
        ]);
        exit;
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            'status' => 'error',
            'message' => 'Database connection failed',
            'error' => $e->getMessage()
        ]);
        exit;
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && $endpoint === '/login') {
    $data = json_decode(file_get_contents('php://input'), true);
    $authController->login($data);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && $endpoint === '/register') {
    $data = json_decode(file_get_contents('php://input'), true);
    if (json_last_error() !== JSON_ERROR_NONE) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid JSON data']);
        exit;
    }
    $authController->register($data);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET' && $endpoint === '/me') {
    try {
        $userId = $auth->authenticate();
        $authController->getCurrentUser();
    } catch (Exception $e) {
        http_response_code(401);
        echo json_encode(['error' => $e->getMessage()]);
    }
    exit;
}

// Protected routes (require authentication)
try {
    // Skip auth for public routes
    $publicRoutes = ['/login', '/register', '/'];
    $isPublicRoute = in_array($endpoint, $publicRoutes);

    if (!$isPublicRoute) {
        if ($endpoint === '/recipes' && $_SERVER['REQUEST_METHOD'] === 'GET') {
            $isPublicRoute = true;
        }

        if (preg_match('#^/recipes/\d+$#', $endpoint) && $_SERVER['REQUEST_METHOD'] === 'GET') {
            $isPublicRoute = true;
        }
    }

    if (!$isPublicRoute) {
        $userId = $auth->authenticate();
    }
} catch (Exception $e) {
    http_response_code(401);
    echo json_encode(['error' => $e->getMessage()]);
    exit;
}

// Admin user management endpoints
if ($endpoint === '/users' && $_SERVER['REQUEST_METHOD'] === 'GET') {
    require_once 'controllers/UserController.php';
    $uc = new UserController();
    $uc->listUsers();
    exit;
}

if (preg_match('#^/users/(\d+)/role$#', $endpoint, $matches)) {
    $userIdParam = $matches[1];
    if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
        $data = json_decode(file_get_contents('php://input'), true);
        require_once 'controllers/UserController.php';
        $uc = new UserController();
        $uc->updateUserRole($userIdParam, $data);
        exit;
    } else {
        http_response_code(405);
        header('Allow: PUT');
        echo json_encode(['status' => 'error', 'message' => 'Method not allowed']);
        exit;
    }
}

// Route the request
if (preg_match('#^/recipes/(\d+)/image$#', $endpoint, $matches)) {
    $recipeId = $matches[1];
    require_once 'controllers/RecipeController.php';
    $controller = new RecipeController();

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $controller->uploadRecipeImage($recipeId);
    } else {
        http_response_code(405);
        header('Allow: POST, OPTIONS');
        echo json_encode(['status' => 'error', 'message' => 'Method not allowed']);
    }
    exit;
}

if (preg_match('#^/recipes/(\d+)$#', $endpoint, $matches)) {
    $recipeId = $matches[1];
    require_once 'controllers/RecipeController.php';
    $controller = new RecipeController();

    switch ($_SERVER['REQUEST_METHOD']) {
        case 'GET':
            $controller->getRecipe($recipeId);
            break;
        case 'PUT':
            $data = json_decode(file_get_contents('php://input'), true);
            if (json_last_error() !== JSON_ERROR_NONE) {
                http_response_code(400);
                echo json_encode(['status' => 'error', 'message' => 'Invalid JSON']);
                break;
            }
            $controller->updateRecipe($recipeId, $data);
            break;
        default:
            http_response_code(405);
            header('Allow: GET, PUT, OPTIONS');
            echo json_encode(['status' => 'error', 'message' => 'Method not allowed']);
    }
    exit;
}

switch ($endpoint) {
    case '/':
        echo json_encode(['status' => 'success', 'message' => 'API is running']);
        break;

    case '/recipes':
        require_once 'controllers/RecipeController.php';
        $controller = new RecipeController();

        switch ($_SERVER['REQUEST_METHOD']) {
            case 'GET':
                $controller->getAllRecipes();
                break;
            case 'POST':
                $data = json_decode(file_get_contents('php://input'), true);
                if (json_last_error() !== JSON_ERROR_NONE) {
                    http_response_code(400);
                    echo json_encode(['status' => 'error', 'message' => 'Invalid JSON']);
                    break;
                }
                $controller->createRecipe($data);
                break;
            default:
                http_response_code(405);
                header('Allow: GET, POST, OPTIONS');
                echo json_encode(['status' => 'error', 'message' => 'Method not allowed']);
        }
        break;

    default:
        http_response_code(404);
        echo json_encode(['status' => 'error', 'message' => 'Endpoint not found']);
        break;
}