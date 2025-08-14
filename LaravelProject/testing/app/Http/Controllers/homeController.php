<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;

class homeController extends Controller
{
    public function login(Request $request){
        $datas = $request->validate([
            'name' => 'required',
            'email'=> 'required',
            'password' => 'required'
        ]);
        $datas['password'] = bcrypt($datas['password']);
        User::create($datas);
        return "you are login";
    } 
}
