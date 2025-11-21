<?php

namespace App\Http\Controllers;

use App\DTOs\CreateUserDTO;
use App\DTOs\UpdateUserDTO;
use App\Http\Requests\User\StoreUserRequest;
use App\Http\Requests\User\UpdateUserRequest;
use App\Services\UserService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function __construct(
        private readonly UserService $userService
    ) {
    }

    /**
     * Display a listing of users
     */
    public function index(Request $request): JsonResponse
    {
        // Check if requesting all users (non-paginated)
        if ($request->query('all') === 'true') {
            $users = $this->userService->all();
            return response()->json($users);
        }

        // Otherwise, return paginated results
        $page = (int) $request->query('page', 1);
        $perPage = (int) $request->query('per_page', 15);
        
        $paginator = $this->userService->list($perPage);
        
        // Convert DTOs to arrays
        $data = array_map(fn($dto) => $dto->toArray(), $paginator->items());
        
        return response()->json([
            'data' => $data,
            'current_page' => $paginator->currentPage(),
            'last_page' => $paginator->lastPage(),
            'per_page' => $paginator->perPage(),
            'total' => $paginator->total(),
        ]);
    }

    /**
     * Get user statistics
     */
    public function stats(): JsonResponse
    {
        $stats = $this->userService->getStats();

        return response()->json($stats);
    }

    /**
     * Store a newly created user
     */
    public function store(StoreUserRequest $request): JsonResponse
    {
        $dto = CreateUserDTO::fromRequest($request->validated());

        $user = $this->userService->create($dto);

        return response()->json([
            'data' => $user->toArray(),
            'message' => 'User created successfully',
        ], 201);
    }

    /**
     * Display the specified user
     */
    public function show(int $id): JsonResponse
    {
        $user = $this->userService->findById($id);

        if (!$user) {
            return response()->json([
                'message' => 'User not found',
            ], 404);
        }

        return response()->json([
            'data' => $user->toArray(),
        ]);
    }

    /**
     * Update the specified user
     */
    public function update(UpdateUserRequest $request, int $id): JsonResponse
    {
        $dto = UpdateUserDTO::fromRequest($request->validated());

        $user = $this->userService->update($id, $dto);

        if (!$user) {
            return response()->json([
                'message' => 'User not found',
            ], 404);
        }

        return response()->json([
            'data' => $user->toArray(),
            'message' => 'User updated successfully',
        ]);
    }

    /**
     * Remove the specified user
     */
    public function destroy(int $id): JsonResponse
    {
        $deleted = $this->userService->delete($id);

        if (!$deleted) {
            return response()->json([
                'message' => 'User not found',
            ], 404);
        }

        return response()->json([
            'message' => 'User deleted successfully',
        ]);
    }
}
