"use client"

import { useState } from "react"
import Link from "next/link"
import { 
  Shield, Star, CheckCircle, Home, AlertCircle,
  Battery, Clock, MapPin, Trophy, Gift, Sparkles,
  Heart, Smile, Book, Gamepad2, Music, Camera
} from "lucide-react"

export default function ChildApp() {
  const [stars, setStars] = useState(248)
  const [sosActive, setSosActive] = useState(false)

  const handleSOS = () => {
    setSosActive(true)
    // Simula envio de SOS
    setTimeout(() => {
      setSosActive(false)
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
      {/* Header Infantil */}
      <header className="bg-gradient-to-r from-[#9B4CFF] to-[#00E0FF] text-white p-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Shield className="w-8 h-8" />
            <div>
              <h1 className="text-lg font-bold">SafeWatch Kids</h1>
              <p className="text-xs text-white/80">Olá, Sofia! 👋</p>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full">
              <Star className="w-4 h-4 text-yellow-300" />
              <span className="text-sm font-bold">{stars}</span>
            </div>
            <div className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full">
              <Battery className="w-4 h-4 text-green-300" />
              <span className="text-sm font-bold">85%</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Avatar e Status */}
        <div className="bg-white rounded-3xl p-6 shadow-xl text-center">
          <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-[#9B4CFF] to-[#00E0FF] rounded-full flex items-center justify-center text-4xl">
            👧
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Sofia</h2>
          <div className="flex items-center justify-center gap-2 text-green-600">
            <CheckCircle className="w-5 h-5" />
            <span className="font-semibold">Tudo certo!</span>
          </div>
          <p className="text-sm text-gray-600 mt-2">Você está em casa 🏠</p>
        </div>

        {/* Botão SOS GRANDE */}
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-3xl p-8 shadow-2xl text-center">
          <button
            onClick={handleSOS}
            disabled={sosActive}
            className={`w-full max-w-xs mx-auto h-32 rounded-3xl font-bold text-2xl transition-all ${
              sosActive
                ? "bg-green-500 text-white scale-95"
                : "bg-white text-red-600 hover:scale-105 active:scale-95 shadow-2xl"
            }`}
          >
            {sosActive ? (
              <div className="flex flex-col items-center gap-2">
                <CheckCircle className="w-12 h-12" />
                <span className="text-lg">SOS Enviado!</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <AlertCircle className="w-12 h-12" />
                <span>BOTÃO SOS</span>
              </div>
            )}
          </button>
          <p className="text-white/90 text-sm mt-4">
            {sosActive 
              ? "Seus pais foram avisados e estão vindo te ajudar!"
              : "Aperte se precisar de ajuda urgente"}
          </p>
        </div>

        {/* Check-ins Rápidos */}
        <div className="bg-white rounded-3xl p-6 shadow-xl">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#00E0FF]" />
            Check-in Rápido
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-gradient-to-br from-green-400 to-green-500 text-white p-4 rounded-2xl font-semibold hover:scale-105 transition-transform shadow-lg">
              <CheckCircle className="w-6 h-6 mx-auto mb-2" />
              Cheguei Bem
            </button>
            <button className="bg-gradient-to-br from-blue-400 to-blue-500 text-white p-4 rounded-2xl font-semibold hover:scale-105 transition-transform shadow-lg">
              <Home className="w-6 h-6 mx-auto mb-2" />
              Saindo Agora
            </button>
          </div>
        </div>

        {/* Estrelas de Boa Conduta */}
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-3xl p-6 shadow-xl border-2 border-yellow-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Star className="w-6 h-6 text-yellow-500" />
              Estrelas de Conduta
            </h3>
            <div className="text-3xl font-bold text-yellow-600">{stars}</div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-white rounded-xl">
              <div className="flex items-center gap-3">
                <Book className="w-5 h-5 text-blue-500" />
                <span className="text-sm font-medium text-gray-900">Estudar no horário</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-bold text-gray-900">+10</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-white rounded-xl">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-sm font-medium text-gray-900">Cumprir tarefas</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-bold text-gray-900">+5</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-white rounded-xl">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-purple-500" />
                <span className="text-sm font-medium text-gray-900">Seguir rota segura</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-bold text-gray-900">+8</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recompensas Disponíveis */}
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-3xl p-6 shadow-xl border-2 border-purple-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Gift className="w-6 h-6 text-[#9B4CFF]" />
            Trocar Estrelas
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white p-4 rounded-2xl text-center hover:scale-105 transition-transform cursor-pointer">
              <Gamepad2 className="w-8 h-8 mx-auto mb-2 text-blue-500" />
              <p className="text-sm font-semibold text-gray-900">30 min de jogo</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-bold text-gray-900">50</span>
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl text-center hover:scale-105 transition-transform cursor-pointer">
              <Music className="w-8 h-8 mx-auto mb-2 text-pink-500" />
              <p className="text-sm font-semibold text-gray-900">Escolher filme</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-bold text-gray-900">100</span>
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl text-center hover:scale-105 transition-transform cursor-pointer">
              <Camera className="w-8 h-8 mx-auto mb-2 text-purple-500" />
              <p className="text-sm font-semibold text-gray-900">Tempo extra tela</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-bold text-gray-900">75</span>
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl text-center hover:scale-105 transition-transform cursor-pointer">
              <Heart className="w-8 h-8 mx-auto mb-2 text-red-500" />
              <p className="text-sm font-semibold text-gray-900">Surpresa especial</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-bold text-gray-900">200</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tarefas do Dia */}
        <div className="bg-white rounded-3xl p-6 shadow-xl">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#004DFF]" />
            Minhas Tarefas Hoje
          </h3>
          <div className="space-y-3">
            {[
              { task: "Arrumar a cama", done: true, stars: 5 },
              { task: "Fazer lição de casa", done: true, stars: 10 },
              { task: "Escovar os dentes", done: false, stars: 3 },
              { task: "Ajudar na cozinha", done: false, stars: 8 },
            ].map((item, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-3 rounded-xl transition-all ${
                  item.done
                    ? "bg-green-50 border-2 border-green-200"
                    : "bg-gray-50 border-2 border-gray-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.done ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                  )}
                  <span className={`text-sm font-medium ${item.done ? "text-green-700 line-through" : "text-gray-900"}`}>
                    {item.task}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm font-bold text-gray-900">+{item.stars}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mensagem Motivacional */}
        <div className="bg-gradient-to-r from-[#9B4CFF] to-[#00E0FF] rounded-3xl p-6 shadow-xl text-white text-center">
          <Sparkles className="w-12 h-12 mx-auto mb-3" />
          <h3 className="text-xl font-bold mb-2">Você está indo muito bem!</h3>
          <p className="text-white/90">Continue assim e ganhe ainda mais estrelas! ⭐</p>
        </div>
      </div>
    </div>
  )
}
