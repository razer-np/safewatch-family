"use client"

import { useState } from "react"
import Link from "next/link"
import { 
  MapPin, Brain, GraduationCap, Route, Shield, AlertTriangle,
  Clock, Users, FileText, Star, Settings, Home, Bell,
  Activity, TrendingUp, CheckCircle, XCircle, Battery,
  Smartphone, Lock, Eye, Camera, Mic
} from "lucide-react"

export default function ParentDashboard() {
  const [selectedChild, setSelectedChild] = useState("Sofia")

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#004DFF] to-[#00E0FF] text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Shield className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">SafeWatch Family</h1>
              <p className="text-xs text-white/80">Painel dos Pais</p>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-white/10 rounded-full transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <Settings className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        {/* Seletor de Filhos */}
        <div className="bg-white rounded-2xl p-4 shadow-lg">
          <div className="flex items-center gap-4 overflow-x-auto">
            <span className="text-sm font-semibold text-gray-600 whitespace-nowrap">Monitorando:</span>
            {["Sofia", "Lucas", "Maria"].map((child) => (
              <button
                key={child}
                onClick={() => setSelectedChild(child)}
                className={`px-6 py-2 rounded-full font-semibold transition-all whitespace-nowrap ${
                  selectedChild === child
                    ? "bg-gradient-to-r from-[#004DFF] to-[#00E0FF] text-white shadow-lg scale-105"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {child}
              </button>
            ))}
            <button className="px-6 py-2 rounded-full border-2 border-dashed border-gray-300 text-gray-500 hover:border-[#00E0FF] hover:text-[#00E0FF] transition-all whitespace-nowrap">
              + Adicionar
            </button>
          </div>
        </div>

        {/* Status Rápido */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <MapPin className="w-8 h-8 text-[#00E0FF]" />
              <span className="text-xs font-semibold text-green-500 bg-green-50 px-2 py-1 rounded-full">
                ATIVO
              </span>
            </div>
            <h3 className="text-sm text-gray-600">Localização</h3>
            <p className="text-lg font-bold text-gray-900">Em Casa</p>
            <p className="text-xs text-gray-500 mt-1">Atualizado há 2 min</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <Battery className="w-8 h-8 text-green-500" />
              <span className="text-xs font-semibold text-gray-600">85%</span>
            </div>
            <h3 className="text-sm text-gray-600">Bateria</h3>
            <p className="text-lg font-bold text-gray-900">Boa</p>
            <p className="text-xs text-gray-500 mt-1">Carregando</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <Activity className="w-8 h-8 text-[#9B4CFF]" />
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <h3 className="text-sm text-gray-600">Bem-Estar</h3>
            <p className="text-lg font-bold text-gray-900">Saudável</p>
            <p className="text-xs text-gray-500 mt-1">Rotina normal</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <Star className="w-8 h-8 text-yellow-500" />
              <span className="text-xs font-semibold text-yellow-600">+12</span>
            </div>
            <h3 className="text-sm text-gray-600">Estrelas</h3>
            <p className="text-lg font-bold text-gray-900">248</p>
            <p className="text-xs text-gray-500 mt-1">Esta semana</p>
          </div>
        </div>

        {/* Funcionalidades Principais */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* IA de Emoções */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 shadow-lg border-2 border-purple-200 hover:scale-105 transition-transform cursor-pointer">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#9B4CFF] rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">IA de Emoções</h3>
                <p className="text-xs text-gray-600">Análise comportamental</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Estado Emocional:</span>
                <span className="text-sm font-semibold text-green-600">Estável</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Ansiedade Digital:</span>
                <span className="text-sm font-semibold text-yellow-600">Baixa</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Risco Isolamento:</span>
                <span className="text-sm font-semibold text-green-600">Mínimo</span>
              </div>
            </div>
            <button className="mt-4 w-full bg-[#9B4CFF] text-white py-2 rounded-xl font-semibold hover:bg-[#8A3FE8] transition-colors">
              Ver Relatório Completo
            </button>
          </div>

          {/* Modo Escola */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 shadow-lg border-2 border-blue-200 hover:scale-105 transition-transform cursor-pointer">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#004DFF] rounded-xl flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Modo Escola</h3>
                <p className="text-xs text-gray-600">Controle automático</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Status:</span>
                <span className="text-sm font-semibold text-gray-600">Inativo</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Próxima ativação:</span>
                <span className="text-sm font-semibold text-gray-900">Segunda 7:30</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Apps bloqueados:</span>
                <span className="text-sm font-semibold text-gray-900">12</span>
              </div>
            </div>
            <button className="mt-4 w-full bg-[#004DFF] text-white py-2 rounded-xl font-semibold hover:bg-[#0040CC] transition-colors">
              Configurar Horários
            </button>
          </div>

          {/* Caminho Seguro */}
          <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-2xl p-6 shadow-lg border-2 border-cyan-200 hover:scale-105 transition-transform cursor-pointer">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#00E0FF] rounded-xl flex items-center justify-center">
                <Route className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Caminho Seguro</h3>
                <p className="text-xs text-gray-600">Rotas monitoradas</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Rotas cadastradas:</span>
                <span className="text-sm font-semibold text-gray-900">3</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Última viagem:</span>
                <span className="text-sm font-semibold text-green-600">✓ Segura</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Desvios hoje:</span>
                <span className="text-sm font-semibold text-gray-900">0</span>
              </div>
            </div>
            <button className="mt-4 w-full bg-[#00E0FF] text-white py-2 rounded-xl font-semibold hover:bg-[#00C8E6] transition-colors">
              Gerenciar Rotas
            </button>
          </div>

          {/* Radar Antiperigos */}
          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 shadow-lg border-2 border-red-200 hover:scale-105 transition-transform cursor-pointer">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Radar Antiperigos</h3>
                <p className="text-xs text-gray-600">IA de segurança</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Alertas hoje:</span>
                <span className="text-sm font-semibold text-green-600">0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Áreas de risco:</span>
                <span className="text-sm font-semibold text-gray-900">5 mapeadas</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Status:</span>
                <span className="text-sm font-semibold text-green-600">Monitorando</span>
              </div>
            </div>
            <button className="mt-4 w-full bg-red-500 text-white py-2 rounded-xl font-semibold hover:bg-red-600 transition-colors">
              Ver Mapa de Riscos
            </button>
          </div>

          {/* Localização em Tempo Real */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 shadow-lg border-2 border-green-200 hover:scale-105 transition-transform cursor-pointer">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Localização Live</h3>
                <p className="text-xs text-gray-600">Precisão de 3 metros</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Local atual:</span>
                <span className="text-sm font-semibold text-gray-900">Casa</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Precisão:</span>
                <span className="text-sm font-semibold text-green-600">Alta (2.8m)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Histórico:</span>
                <span className="text-sm font-semibold text-gray-900">30 dias</span>
              </div>
            </div>
            <button className="mt-4 w-full bg-green-500 text-white py-2 rounded-xl font-semibold hover:bg-green-600 transition-colors">
              Abrir Mapa ao Vivo
            </button>
          </div>

          {/* Relatórios Semanais */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 shadow-lg border-2 border-orange-200 hover:scale-105 transition-transform cursor-pointer">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Relatórios IA</h3>
                <p className="text-xs text-gray-600">Insights semanais</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Último relatório:</span>
                <span className="text-sm font-semibold text-gray-900">Há 2 dias</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Próximo em:</span>
                <span className="text-sm font-semibold text-gray-900">5 dias</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Formato:</span>
                <span className="text-sm font-semibold text-gray-900">PDF</span>
              </div>
            </div>
            <button className="mt-4 w-full bg-orange-500 text-white py-2 rounded-xl font-semibold hover:bg-orange-600 transition-colors">
              Baixar Último Relatório
            </button>
          </div>
        </div>

        {/* Atividade Recente */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="w-6 h-6 text-[#004DFF]" />
            Atividade Recente
          </h2>
          <div className="space-y-3">
            {[
              { icon: CheckCircle, text: "Check-in: Cheguei bem na escola", time: "8:15", color: "text-green-500" },
              { icon: MapPin, text: "Localização atualizada: Escola Municipal", time: "8:14", color: "text-blue-500" },
              { icon: Star, text: "Ganhou 5 estrelas por cumprir tarefa", time: "7:45", color: "text-yellow-500" },
              { icon: Smartphone, text: "Modo Escola ativado automaticamente", time: "7:30", color: "text-purple-500" },
              { icon: CheckCircle, text: "Check-in: Saindo de casa", time: "7:20", color: "text-green-500" },
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <activity.icon className={`w-5 h-5 ${activity.color}`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.text}</p>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Plano Premium */}
        <div className="bg-gradient-to-r from-[#9B4CFF] to-[#004DFF] rounded-2xl p-6 shadow-2xl text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold mb-2">Plano Premium Ativo</h2>
              <p className="text-white/80">Acesso ilimitado a todas as funcionalidades</p>
            </div>
            <Shield className="w-16 h-16 text-white/30" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="text-center">
              <CheckCircle className="w-6 h-6 mx-auto mb-2" />
              <p className="text-xs">Localização Ilimitada</p>
            </div>
            <div className="text-center">
              <Brain className="w-6 h-6 mx-auto mb-2" />
              <p className="text-xs">IA de Comportamento</p>
            </div>
            <div className="text-center">
              <Route className="w-6 h-6 mx-auto mb-2" />
              <p className="text-xs">Caminho Seguro</p>
            </div>
            <div className="text-center">
              <FileText className="w-6 h-6 mx-auto mb-2" />
              <p className="text-xs">Relatórios IA</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
