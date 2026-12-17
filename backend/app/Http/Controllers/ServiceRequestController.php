<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ServiceRequestController extends Controller
{
    public function index(Request $request)
    {
        return response()->json([
            'requests' => $request->user()->serviceRequests()->latest('id')->get(),
        ]);
    }

    // Looking requests up through the user means nobody can open another user's request.
    public function show(Request $request, string $id)
    {
        return response()->json([
            'request' => $request->user()->serviceRequests()->findOrFail($id),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'subject' => ['required', 'string', 'max:100'],
            'details' => ['nullable', 'string', 'max:1000'],
        ]);

        $serviceRequest = $request->user()->serviceRequests()->create($data + ['status' => 'open']);

        return response()->json(['request' => $serviceRequest], 201);
    }

    public function update(Request $request, string $id)
    {
        $serviceRequest = $request->user()->serviceRequests()->findOrFail($id);
        $serviceRequest->update($request->validate([
            'subject' => ['sometimes', 'required', 'string', 'max:100'],
            'details' => ['sometimes', 'nullable', 'string', 'max:1000'],
            'status' => ['sometimes', 'required', 'in:open,resolved'],
        ]));

        return response()->json(['request' => $serviceRequest]);
    }

    public function destroy(Request $request, string $id)
    {
        $request->user()->serviceRequests()->findOrFail($id)->delete();

        return response()->json(['message' => 'Request deleted']);
    }
}
