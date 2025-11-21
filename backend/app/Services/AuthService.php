<?php

namespace App\Services;

use App\DTOs\LoginDTO;
use App\DTOs\UserDTO;
use Illuminate\Support\Facades\Auth;
use Tymon\JWTAuth\Facades\JWTAuth;

class AuthService
{
    /**
     * Attempt to authenticate user and return JWT token
     */
    public function login(LoginDTO $dto): ?array
    {
        if (!$token = Auth::attempt($dto->toArray())) {
            return null;
        }

        return $this->respondWithToken($token);
    }

    /**
     * Get authenticated user
     */
    public function me(): UserDTO
    {
        return UserDTO::fromModel(Auth::user());
    }

    /**
     * Logout user (invalidate token)
     */
    public function logout(): void
    {
        Auth::logout();
    }

    /**
     * Refresh JWT token
     */
    public function refresh(): array
    {
        return $this->respondWithToken(Auth::refresh());
    }

    /**
     * Get the token array structure.
     */
    protected function respondWithToken(string $token): array
    {
        return [
            'access_token' => $token,
            'token_type' => 'bearer',
            'expires_in' => Auth::factory()->getTTL() * 60,
            'user' => UserDTO::fromModel(Auth::user())->toArray(),
        ];
    }
}
