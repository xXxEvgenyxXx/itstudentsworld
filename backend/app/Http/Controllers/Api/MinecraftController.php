<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class MinecraftController extends Controller
{
    public function checkBan(Request $request): JsonResponse
    {
        $data = $request->validate([
            'login' => ['required', 'string', 'regex:/^[a-zA-Z0-9_]{3,16}$/'],
        ]);

        $user = User::where('login', $data['login'])->first();

        return response()->json([
            'login' => $data['login'],
            'registered' => (bool) $user,
            'banned' => (bool) ($user?->is_banned ?? false),
        ]);
    }

    public function ban(Request $request): JsonResponse
    {
        $data = $request->validate([
            'login' => ['required', 'string', 'regex:/^[a-zA-Z0-9_]{3,16}$/'],
            'reason' => ['nullable', 'string', 'max:255'],
        ]);

        $user = User::where('login', $data['login'])->first();

        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        if ($user->isOwner()) {
            return response()->json(['message' => 'Cannot ban owner'], 403);
        }

        $user->is_banned = true;
        $user->save();

        // Разлогиниваем на сайте
        $user->tokens()->delete();

        return response()->json([
            'message' => 'User banned',
            'login' => $user->login,
        ]);
    }

    public function unban(Request $request): JsonResponse
    {
        $data = $request->validate([
            'login' => ['required', 'string', 'regex:/^[a-zA-Z0-9_]{3,16}$/'],
        ]);

        $user = User::where('login', $data['login'])->first();

        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        $user->is_banned = false;
        $user->save();

        return response()->json([
            'message' => 'User unbanned',
            'login' => $user->login,
        ]);
    }

    public function heartbeat(Request $request): JsonResponse
    {
        $data = $request->validate([
            'online' => ['required', 'integer', 'min:0'],
            'max_players' => ['nullable', 'integer', 'min:0'],
            'tps' => ['nullable', 'numeric'],
        ]);

        Cache::put('minecraft:heartbeat', [
            'online' => $data['online'],
            'max_players' => $data['max_players'] ?? null,
            'tps' => $data['tps'] ?? null,
            'last_seen' => now()->timestamp,
        ], now()->addMinutes(5));

        return response()->json(['ok' => true]);
    }

    public function serverStatus(): JsonResponse
    {
        $this->authorize('viewAny', User::class);

        $hb = Cache::get('minecraft:heartbeat');
        $isOnline = $hb && (now()->timestamp - (int) $hb['last_seen'] <= 30);

        return response()->json([
            'status' => $isOnline ? 'online' : 'offline',
            'online' => $hb['online'] ?? 0,
            'max_players' => $hb['max_players'] ?? null,
            'tps' => $hb['tps'] ?? null,
            'last_seen' => $hb['last_seen'] ?? null,
        ]);
    }
}
