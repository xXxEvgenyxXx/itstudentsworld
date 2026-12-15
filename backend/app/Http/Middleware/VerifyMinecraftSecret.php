<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class VerifyMinecraftSecret
{
    public function handle(Request $request, Closure $next): Response
    {
        $secret = (string) config('services.minecraft.secret');
        $header = (string) $request->header('X-Minecraft-Secret', '');

        if ($secret === '' || !hash_equals($secret, $header)) {
            abort(403, 'Invalid Minecraft secret');
        }

        return $next($request);
    }
}
