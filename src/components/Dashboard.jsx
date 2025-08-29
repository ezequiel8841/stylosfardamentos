import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import {
  Package,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  DollarSign,
  Factory,
  Shirt,
  Scissors,
  Ruler,
  Box,
  Clock,
  Truck
} from 'lucide-react'

const Dashboard = () => {
  // Dados mockados para demonstração, adaptados para fardamentos
  const stats = [
    {
      title: 'Valor Total do Estoque',
      value: 'R$ 2.847.350,00',
      icon: DollarSign,
      trend: '+12.5%',
      trendUp: true,
      description: 'em relação ao mês anterior'
    },
    {
      title: 'Fardamentos em Estoque',
      value: '1.247 UN',
      icon: Shirt,
      trend: '+3.2%',
      trendUp: true,
      description: 'em relação ao mês anterior'
    },
    {
      title: 'Ordens de Produção Ativas',
      value: '23',
      icon: Factory,
      trend: '-5.1%',
      trendUp: false,
      description: 'em relação ao mês anterior'
    },
    {
      title: 'Tecidos Abaixo do Mínimo',
      value: '18 rolos',
      icon: AlertTriangle,
      trend: '+2',
      trendUp: false,
      description: 'em relação ao mês anterior'
    }
  ]

  const lowStockItems = [
    { name: 'Malha PV Azul', current: '45m', minimum: '100m', status: 'Baixo' },
    { name: 'Brim Preto', current: '12kg', minimum: '50kg', status: 'Baixo' },
    { name: 'Linha de Costura Branca', current: '8un', minimum: '25un', status: 'Baixo' },
    { name: 'Botão Social 2 furos', current: '3un', minimum: '15un', status: 'Baixo' },
    { name: 'Zíper 20cm', current: '85un', minimum: '200un', status: 'Baixo' }
  ]

  const recentMovements = [
    { type: 'RECEBIMENTO', item: 'Malha PV Azul', quantity: '500m', time: '2h atrás', icon: Truck },
    { type: 'PRODUÇÃO', item: 'Camisa Polo M', quantity: '100un', time: '3h atrás', icon: Factory },
    { type: 'DESPESA', item: 'Material de Limpeza', quantity: '5L', time: '4h atrás', icon: TrendingDown },
    { type: 'TRANSFERÊNCIA', item: 'Brim Preto', quantity: '200kg', time: '5h atrás', icon: Package }
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-600">Visão geral do sistema de estoque e produção da Stylos Fardamentos</p>
        </div>
      </div>

      {/* KPIs - Cards Compactos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="shadow-md border-blue-100 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-xl font-bold text-gray-900 mb-1">{stat.value}</p>
                    <div className="flex items-center text-xs">
                      {stat.trendUp ? (
                        <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
                      )}
                      <span className={stat.trendUp ? 'text-green-600' : 'text-red-600'}>
                        {stat.trend}
                      </span>
                      <span className="text-gray-500 ml-1">{stat.description}</span>
                    </div>
                  </div>
                  <div className="ml-3">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Tecidos e Insumos Abaixo do Mínimo - Compacto */}
        <Card className="shadow-md border-blue-100">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-amber-500" />
              Tecidos e Insumos Abaixo do Mínimo
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {lowStockItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-amber-50 rounded-lg border border-amber-200">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">{item.name}</p>
                    <p className="text-xs text-gray-600">Atual: {item.current} | Mínimo: {item.minimum}</p>
                  </div>
                  <Badge className="bg-amber-100 text-amber-800 text-xs px-2 py-1">
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Movimentações Recentes - Compacto */}
        <Card className="shadow-md border-blue-100">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center">
              <Clock className="h-5 w-5 mr-2 text-primary" />
              Movimentações Recentes
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {recentMovements.map((movement, index) => {
                const Icon = movement.icon
                return (
                  <div key={index} className="flex items-center justify-between p-2 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center space-x-3">
                      <div className="p-1 bg-primary rounded-full">
                        <Icon className="h-3 w-3 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{movement.item}</p>
                        <p className="text-xs text-gray-600">{movement.type}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary text-sm">{movement.quantity}</p>
                      <p className="text-xs text-gray-500">{movement.time}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráfico de Produção Mensal - Compacto */}
      <Card className="shadow-md border-blue-100">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold flex items-center">
            <Factory className="h-5 w-5 mr-2 text-primary" />
            Produção de Fardamentos - Últimos 6 Meses
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid grid-cols-6 gap-2">
            {[
              { month: 'Jul', value: 850, color: 'bg-blue-200' },
              { month: 'Ago', value: 920, color: 'bg-blue-300' },
              { month: 'Set', value: 780, color: 'bg-blue-200' },
              { month: 'Out', value: 1100, color: 'bg-blue-400' },
              { month: 'Nov', value: 1250, color: 'bg-blue-500' },
              { month: 'Dez', value: 1180, color: 'bg-blue-400' }
            ].map((data, index) => (
              <div key={index} className="text-center">
                <div className="mb-2">
                  <div 
                    className={`${data.color} rounded-t-lg transition-all duration-500 hover:scale-110`}
                    style={{ height: `${(data.value / 1250) * 60}px` }}
                  ></div>
                </div>
                <p className="text-xs font-medium text-gray-700">{data.month}</p>
                <p className="text-xs text-gray-500">{data.value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Dashboard

