package com.example.mariacochitaapp.network

import okhttp3.OkHttpClient
import java.util.concurrent.TimeUnit

// Cliente HTTP único para toda la app.
// Timeouts amplios: Render (plan gratuito) tarda 30-60 s en despertar tras inactividad.
object ClienteHttp {
    val cliente: OkHttpClient = OkHttpClient.Builder()
        .connectTimeout(30, TimeUnit.SECONDS)
        .readTimeout(90, TimeUnit.SECONDS)
        .writeTimeout(90, TimeUnit.SECONDS)
        .build()
}