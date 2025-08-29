import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import {
  Package,
  TrendingDown,
  Factory,
  Truck,
  Plus,
  Settings,
  BarChart3,
  Menu,
  X,
  Shirt,
  Ruler
} from 'lucide-react'
import './App.css'

// Componentes das abas
import StockReport from './components/StockReport'
import ExpenseLoss from './components/ExpenseLoss'
import Production from './components/Production'
import Receiving from './components/Receiving'
import Products from './components/Products'
import BOMConfig from './components/BOMConfig'
import Dashboard from './components/Dashboard'
import Transformation from './components/Transformation'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3, component: Dashboard },
    { id: 'stock-report', label: 'Relatório de Estoque', icon: Package, component: StockReport },
    { id: 'expense-loss', label: 'Despesa/Perda', icon: TrendingDown, component: ExpenseLoss },
    { id: 'production', label: 'Ordens de Produção', icon: Factory, component: Production },
    { id: 'transformation', label: 'Transformação', icon: Ruler, component: Transformation },
    { id: 'receiving', label: 'Recebimento', icon: Truck, component: Receiving },
    { id: 'products', label: 'Produtos', icon: Shirt, component: Products },
    { id: 'bom-config', label: 'Ficha Técnica (BOM)', icon: Settings, component: BOMConfig },
  ]

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || Dashboard

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 animate-fade-in">
        {/* Header com gradiente azul */}
        <header className="bg-gradient-blue text-white shadow-lg border-b border-blue-600">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden text-white hover:bg-blue-600 transition-all duration-300"
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <Shirt className="h-5 w-5 text-blue-600" />
                </div>
                <h1 className="text-xl font-bold">
                  Stylos Fardamentos - Sistema de Gestão
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="hidden sm:flex items-center space-x-2 bg-blue-600 px-3 py-1 rounded-full">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse-custom"></div>
                <span className="text-sm font-medium">Online</span>
              </div>
              <span className="text-sm bg-blue-600 px-3 py-1 rounded-full">Empresa: Stylos Fardamentos</span>
            </div>
          </div>
        </header>

        <div className="flex">
          {/* Sidebar com animações */}
          <aside className={`
            fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-all duration-300 ease-in-out
            md:relative md:translate-x-0 md:shadow-lg md:border-r border-blue-100
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          `}>
            <div className="flex flex-col h-full pt-16 md:pt-0">
              <div className="p-4 border-b border-blue-100 bg-gradient-blue-light">
                <h3 className="font-semibold text-blue-900">Menu Principal</h3>
              </div>
              <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                {tabs.map((tab, index) => {
                  const Icon = tab.icon
                  return (
                    <Button
                      key={tab.id}
                      variant={activeTab === tab.id ? 'default' : 'ghost'}
                      className={`w-full justify-start transition-all duration-300 hover-lift animate-slide-in ${
                        activeTab === tab.id 
                          ? 'bg-gradient-blue text-white shadow-md hover:bg-blue-600' 
                          : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'
                      }`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                      onClick={() => {
                        setActiveTab(tab.id)
                        setSidebarOpen(false)
                      }}
                    >
                      <Icon className="mr-3 h-4 w-4" />
                      {tab.label}
                    </Button>
                  )
                })}
              </nav>
              <div className="p-4 border-t border-blue-100 bg-gradient-blue-light">
                <div className="text-xs text-blue-700 text-center">
                  <p className="font-medium">Sistema v2.0</p>
                  <p>Stylos Fardamentos</p>
                </div>
              </div>
            </div>
          </aside>

          {/* Overlay para mobile com animação */}
          {sidebarOpen && (
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden transition-opacity duration-300 animate-fade-in"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* Main Content com animações */}
          <main className="flex-1 p-6 bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
            <div className="animate-fade-in">
              <ActiveComponent />
            </div>
          </main>
        </div>

        {/* Floating Action Button */}
        <div className="fixed bottom-6 right-6 z-30">
          <Button 
            className="w-14 h-14 rounded-full bg-gradient-blue text-white shadow-lg hover:shadow-xl transition-all duration-300 hover-lift animate-bounce-custom"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <Package className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </Router>
  )
}

export default App

