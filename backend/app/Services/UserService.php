<?php

namespace App\Services;

use App\DTOs\CreateUserDTO;
use App\DTOs\UpdateUserDTO;
use App\DTOs\UserDTO;
use App\Jobs\SendWelcomeEmailJob;
use App\Models\User;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Hash;

class UserService
{
    /**
     * Get paginated list of users
     */
    public function list(int $perPage = 15): LengthAwarePaginator
    {
        $paginator = User::orderBy('created_at', 'desc')->paginate($perPage);
        
        // Transform models to DTOs
        $paginator->getCollection()->transform(function (User $user) {
            return UserDTO::fromModel($user);
        });
        
        return $paginator;
    }

    /**
     * Get all users as DTOs
     */
    public function all(): array
    {
        return User::orderBy('created_at', 'desc')
            ->get()
            ->map(fn(User $user) => UserDTO::fromModel($user))
            ->toArray();
    }

    /**
     * Find user by ID
     */
    public function findById(int $id): ?UserDTO
    {
        $user = User::find($id);

        return $user ? UserDTO::fromModel($user) : null;
    }

    /**
     * Create new user
     */
    public function create(CreateUserDTO $dto): UserDTO
    {
        $data = $dto->toArray();
        $data['password'] = Hash::make($dto->password);

        $user = User::create($data);

        // Dispatch job to send welcome email
        SendWelcomeEmailJob::dispatch($user);

        return UserDTO::fromModel($user);
    }

    /**
     * Update existing user
     */
    public function update(int $id, UpdateUserDTO $dto): ?UserDTO
    {
        $user = User::find($id);

        if (!$user) {
            return null;
        }

        $data = $dto->toArray();

        if (isset($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        }

        $user->update($data);

        return UserDTO::fromModel($user->fresh());
    }

    /**
     * Delete user
     */
    public function delete(int $id): bool
    {
        $user = User::find($id);

        if (!$user) {
            return false;
        }

        return $user->delete();
    }

    /**
     * Check if email already exists
     */
    public function emailExists(string $email, ?int $exceptId = null): bool
    {
        $query = User::where('email', $email);

        if ($exceptId) {
            $query->where('id', '!=', $exceptId);
        }

        return $query->exists();
    }

    /**
     * Get user statistics
     */
    public function getStats(): array
    {
        $totalUsers = User::count();
        $totalAdmins = User::where('role', 'admin')->count();
        $totalRegularUsers = User::where('role', 'user')->count();

        return [
            'total_users' => $totalUsers,
            'total_admins' => $totalAdmins,
            'total_regular_users' => $totalRegularUsers,
        ];
    }
}
