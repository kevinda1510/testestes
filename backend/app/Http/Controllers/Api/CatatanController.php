<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Catatan;
use Illuminate\Http\Request;

class CatatanController extends Controller
{
    public function index()
    {
        return response()->json(
            Catatan::latest()->get()
        );
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'judul' => 'required|string|max:255',
            'isi' => 'nullable|string',
        ]);

        $catatan = Catatan::create($data);

        return response()->json($catatan, 201);
    }

    public function update(Request $request, Catatan $catatan)
    {
        $data = $request->validate([
            'judul' => 'required|string|max:255',
            'isi' => 'nullable|string',
        ]);

        $catatan->update($data);

        return response()->json($catatan);
    }

    public function destroy(Catatan $catatan)
    {
        $catatan->delete();

        return response()->json([
            'pesan' => 'Catatan berhasil dihapus.'
        ]);
    }
}