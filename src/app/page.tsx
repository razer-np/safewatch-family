"use client"

import Link from "next/link"
import { Shield, Users, Baby } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#004DFF] via-[#0066FF] to-[#00E0FF] flex flex-col items-center justify-center p-4">
      {/* Logo e Título */}
      <div className="text-center mb-12 animate-fade-in">
        <div className="flex items-center justify-center mb-4">
          <Shield className="w-16 h-16 text-white animate-pulse-glow" />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
          SafeWatch Family
        </h1>
        <p className="text-xl md:text-2xl text-white/90 font-light">
          Controle Parental Inteligente com IA
        </p>
        <div className="mt-2 px-4 py-1 bg-[#9B4CFF] rounded-full inline-block">
          <span className="text-white text-sm font-semibold">Versão 2.0</span>
        </div>
      </div>

      {/* Cards de Seleção */}
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl w-full">
        {/* Card Pais */}
        <Link href="/parent">
          <div className="group bg-white/10 backdrop-blur-lg rounded-3xl p-8 border-2 border-white/20 hover:border-[#00E0FF] transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 bg-gradient-to-br from-[#00E0FF] to-[#004DFF] rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">
                Aplicativo dos Pais
              </h2>
              <p className="text-white/80 text-lg">
                Monitore, proteja e acompanhe seus filhos com tecnologia de ponta
              </p>
              <div className="flex flex-wrap gap-2 justify-center mt-4">
                <span className="px-3 py-1 bg-white/20 rounded-full text-white text-xs">
                  Localização em Tempo Real
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-white text-xs">
                  IA de Comportamento
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-white text-xs">
                  Relatórios Inteligentes
                </span>
              </div>
            </div>
          </div>
        </Link>

        {/* Card Criança */}
        <Link href="/child">
          <div className="group bg-white/10 backdrop-blur-lg rounded-3xl p-8 border-2 border-white/20 hover:border-[#9B4CFF] transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 bg-gradient-to-br from-[#9B4CFF] to-[#00E0FF] rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                <Baby className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">
                Aplicativo da Criança
              </h2>
              <p className="text-white/80 text-lg">
                Interface segura e divertida com gamificação e recompensas
              </p>
              <div className="flex flex-wrap gap-2 justify-center mt-4">
                <span className="px-3 py-1 bg-white/20 rounded-full text-white text-xs">
                  Botão SOS
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-white text-xs">
                  Estrelas de Conduta
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-white text-xs">
                  Check-in Seguro
                </span>
              </div>
            </div>
          </div>
        </Link>
      </div>

      {/* Features Destaque */}
      <div className="mt-12 text-center max-w-3xl">
        <p className="text-white/70 text-sm mb-4">Funcionalidades Premium</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm border border-white/20">
            🧠 IA de Emoções Digitais
          </span>
          <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm border border-white/20">
            🎓 Modo Escola Automático
          </span>
          <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm border border-white/20">
            🛣️ Caminho Seguro com IA
          </span>
          <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm border border-white/20">
            ⚡ Radar Antiperigos
          </span>
          <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm border border-white/20">
            🎮 Sistema de Gamificação
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-12 text-white/60 text-sm">
        <p>Segurança, Privacidade e Bem-Estar Digital</p>
      </div>
    </div>
  )
}
