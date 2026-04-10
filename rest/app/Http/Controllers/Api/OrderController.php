<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $order = Order::with(['user', 'details'])->get();

        return response()->json(['data' => $order], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate($this->validating());

        $validate['id_order'] = $this->generateIdOrder();
        $order = Order::create($validate);

        return response()->json([
            'message' => 'Order is created',
            'data' => $order
        ], 200);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $order = Order::where('id_order', $id)->first();

        if (!$order) {
            return response()->json(['message' => "Order id not found"], 404);
        }

        $validate = $request->validate($this->validating());

        $order->update($validate);

        return response()->json([
            'message' => 'Order is updated',
            'data' => $order
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $order = Order::findOrFail($id);

        if (!$order) {
            return response()->json(['message' => 'Order not found'], 404);
        }

        $order->delete();

        return response()->json(['message' => 'Order is deleted'], 200);
    }

    private function generateIdOrder()
    {
        $number = Order::count();

        $generateIdOrder = 'ORDR-' . date("Ymd") . str_pad($number + 1, 6, "0", STR_PAD_LEFT);

        return $generateIdOrder;
    }

    private function validating()
    {
        $validating = [
            'id_user' => 'required|integer|exists:users,id',
            'order_date' => 'required|date|date_format:Y-m-d',
            'status' => 'required|string',
            'address' => 'required|string',
            'phone' => 'required|string',
            'total_price' => 'string|required',
            'status' => 'string|required'
        ];

        return $validating;
    }
}
