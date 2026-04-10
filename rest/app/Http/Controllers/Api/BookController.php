<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class BookController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $book = Book::with(['details', 'category', 'carts'])->get();

        return response()->json(['data' => $book], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate($this->validating());

        $file = $request->file('cover_image');
        $path = $file->store('uploads', 'public');

        $validate['cover_image'] = $path;
        $validate['id_book'] = $this->generateIdBook();
        $book = Book::create($validate);

        return response()->json([
            'message' => 'Book is created',
            'data' => $book
        ], 200);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $book = Book::where('id_book', $id)->with(['details', 'category', 'carts'])->first();
        
        if (!$book) {
            return response()->json(['message' => 'Book not found'], 404);
        }

        return response()->json(['data' => $book], 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $book = Book::where('id_book', $id)->first();
        if (!$book) {
            return response()->json(['message' => "Book id not found"], 404);
        }

        $validate = $request->validate($this->validatingForUpdate());

        if ($request->hasFile('cover_image')) {
            if ($book->cover_image) {
                Storage::disk("public")->delete($book->cover_image);
            }

            $file = $request->file('cover_image');
            $path = $file->store('uploads', 'public');

            $validate['cover_image'] = $path;
        }

        $book->update($validate);

        return response()->json([
            'message' => 'Book is updated',
            'data' => $book
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        // Cari buku berdasarkan id_book
        $book = Book::where('id_book', $id)->first();

        if (!$book) {
            return response()->json(['message' => 'Book not found'], 404);
        }

        // Cek apakah buku masih digunakan di carts atau details
        if ($book->carts()->exists() || $book->details()->exists()) {
            return response()->json([
                'message' => 'Book cannot be deleted because it still exists in carts or order details.'
            ], 409);
        }

        // Hapus file cover jika ada
        if ($book->cover_image && Storage::disk("public")->exists($book->cover_image)) {
            Storage::disk("public")->delete($book->cover_image);
        }

        $book->delete();

        return response()->json(['message' => 'Book is deleted'], 200);
    }

    /**
     * Generate unique ID for book
     */
    private function generateIdBook()
    {
        // Ambil ID terakhir berdasarkan created_at
        $lastBook = Book::orderBy('created_at', 'desc')->first();
        
        if ($lastBook) {
            // Ambil 6 digit terakhir dari ID terakhir
            $lastId = $lastBook->id_book;
            $lastNumber = (int) substr($lastId, -6);
            $newNumber = $lastNumber + 1;
        } else {
            $newNumber = 1;
        }
        
        $generateIdBook = 'BOOK-' . date("Ymd") . str_pad($newNumber, 6, "0", STR_PAD_LEFT);
        
        // Pastikan ID benar-benar unik (jika bentrok karena beda tanggal)
        while (Book::where('id_book', $generateIdBook)->exists()) {
            $newNumber++;
            $generateIdBook = 'BOOK-' . date("Ymd") . str_pad($newNumber, 6, "0", STR_PAD_LEFT);
        }
        
        return $generateIdBook;
    }

    /**
     * Validation rules for storing book
     */
    private function validating()
    {
        $validating = [
            'id_category' => 'string|required|exists:categories,id_category',
            'title' => 'string|required',
            'author' => 'string|required',
            'price' => 'string|required',
            'stock' => 'integer|required',
            'description' => 'string|required',
            'cover_image' => 'image|required',
        ];

        return $validating;
    }

    /**
     * Validation rules for updating book
     */
    private function validatingForUpdate()
    {
        $validating = [
            'id_category' => 'string|exists:categories,id_category',
            'title' => 'string',
            'author' => 'string',
            'price' => 'string',
            'stock' => 'integer',
            'description' => 'string',
            'cover_image' => 'image',
        ];

        return $validating;
    }
}