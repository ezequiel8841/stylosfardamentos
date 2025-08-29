import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.jsx'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table.jsx'
import {
  Search,
  Filter,
  Download,
  Printer,
  Eye,
  Package,
  Shirt,
  Ruler,
  Factory,
  AlertTriangle
} from 'lucide-react'

const StockReport = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedWarehouse, setSelectedWarehouse] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [showFilters, setShowFilters] = useState(false)

  // Dados mockados para demonstração, adaptados para fardamentos
  const stockData = [
    {
      id: 1,
      product: 'Malha PV Azul',
      sku: 'MALHA-PV-AZUL',
      type: 'MP',
      warehouse: 'Depósito Principal',
      location: 'Rua A - Prateleira 01',
      lot: 'L001-2024-01',
      quantity: 450,
      unit: 'm',
      unitCost: 12.50,
      totalValue: 5625.00,
      minimum: 100,
      status: 'normal',
      lastMovement: '2024-01-15'
    },
    {
      id: 2,
      product: 'Brim Preto',
      sku: 'BRIM-PRETO',
      type: 'MP',
      warehouse: 'Depósito Principal',
      location: 'Rua A - Prateleira 02',
      lot: 'L002-2024-01',
      quantity: 12,
      unit: 'kg',
      unitCost: 25.00,
      totalValue: 300.00,
      minimum: 50,
      status: 'low',
      lastMovement: '2024-01-14'
    },
    {
      id: 3,
      product: 'Camisa Polo M',
      sku: 'POLO-M',
      type: 'PA',
      warehouse: 'Depósito Acabados',
      location: 'Rua B - Prateleira 01',
      lot: 'L003-2024-01',
      quantity: 250,
      unit: 'un',
      unitCost: 35.00,
      totalValue: 8750.00,
      minimum: 50,
      status: 'normal',
      lastMovement: '2024-01-16'
    },
    {
      id: 4,
      product: 'Linha de Costura Branca',
      sku: 'LINHA-BRANCA',
      type: 'CONSUMO',
      warehouse: 'Depósito Insumos',
      location: 'Rua C - Prateleira 01',
      lot: 'L004-2024-01',
      quantity: 8,
      unit: 'un',
      unitCost: 4.50,
      totalValue: 36.00,
      minimum: 25,
      status: 'low',
      lastMovement: '2024-01-13'
    },
    {
      id: 5,
      product: 'Calça Social 42',
      sku: 'CALCA-42',
      type: 'PA',
      warehouse: 'Depósito Acabados',
      location: 'Rua B - Prateleira 02',
      lot: 'L005-2024-01',
      quantity: 180,
      unit: 'un',
      unitCost: 45.00,
      totalValue: 8100.00,
      minimum: 30,
      status: 'normal',
      lastMovement: '2024-01-16'
    },
    {
      id: 6,
      product: 'Botão Social 2 furos',
      sku: 'BOTAO-SOCIAL',
      type: 'CONSUMO',
      warehouse: 'Depósito Insumos',
      location: 'Rua C - Prateleira 02',
      lot: 'L006-2024-01',
      quantity: 3,
      unit: 'un',
      unitCost: 0.25,
      totalValue: 0.75,
      minimum: 15,
      status: 'critical',
      lastMovement: '2024-01-12'
    }
  ]

  const getStatusBadge = (status) => {
    switch (status) {
      case 'critical':
        return <Badge className="bg-red-100 text-red-800 text-xs">Crítico</Badge>
      case 'low':
        return <Badge className="bg-amber-100 text-amber-800 text-xs">Baixo</Badge>
      case 'normal':
        return <Badge className="bg-green-100 text-green-800 text-xs">Normal</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 text-xs">-</Badge>
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'MP':
        return <Ruler className="h-4 w-4 text-blue-600" />
      case 'PA':
        return <Shirt className="h-4 w-4 text-green-600" />
      case 'CONSUMO':
        return <Package className="h-4 w-4 text-purple-600" />
      default:
        return <Package className="h-4 w-4 text-gray-600" />
    }
  }

  const getTypeLabel = (type) => {
    switch (type) {
      case 'MP':
        return 'Matéria-Prima'
      case 'PA':
        return 'Produto Acabado'
      case 'CONSUMO':
        return 'Material de Consumo'
      default:
        return type
    }
  }

  const filteredData = stockData.filter(item => {
    const matchesSearch = item.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesWarehouse = selectedWarehouse === 'all' || item.warehouse === selectedWarehouse
    const matchesType = selectedType === 'all' || item.type === selectedType
    
    return matchesSearch && matchesWarehouse && matchesType
  })

  const totalValue = filteredData.reduce((sum, item) => sum + item.totalValue, 0)
  const lowStockItems = filteredData.filter(item => item.status === 'low' || item.status === 'critical').length

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Relatório de Estoque</h2>
          <p className="text-gray-600">Controle detalhado de tecidos, insumos e fardamentos</p>
        </div>
        <div className="flex space-x-2 mt-4 sm:mt-0">
          <Button variant="outline" size="sm" className="border-blue-200 text-blue-700 hover:bg-blue-50">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Button variant="outline" size="sm" className="border-blue-200 text-blue-700 hover:bg-blue-50">
            <Printer className="h-4 w-4 mr-2" />
            Imprimir
          </Button>
        </div>
      </div>

      {/* Resumo Compacto */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="shadow-md border-blue-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total de Itens</p>
                <p className="text-2xl font-bold text-gray-900">{filteredData.length}</p>
              </div>
              <Package className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-blue-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Valor Total</p>
                <p className="text-2xl font-bold text-gray-900">R$ {totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
              </div>
              <Factory className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-blue-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Itens Baixo Estoque</p>
                <p className="text-2xl font-bold text-red-600">{lowStockItems}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtros Compactos */}
      <Card className="shadow-md border-blue-100">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Buscar por produto ou SKU..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-blue-200 focus:border-primary focus:ring-primary"
                />
              </div>
            </div>
            <Select value={selectedWarehouse} onValueChange={setSelectedWarehouse}>
              <SelectTrigger className="w-full sm:w-48 border-blue-200 focus:border-primary focus:ring-primary">
                <SelectValue placeholder="Depósito" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Depósitos</SelectItem>
                <SelectItem value="Depósito Principal">Depósito Principal</SelectItem>
                <SelectItem value="Depósito Acabados">Depósito Acabados</SelectItem>
                <SelectItem value="Depósito Insumos">Depósito Insumos</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-full sm:w-48 border-blue-200 focus:border-primary focus:ring-primary">
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Tipos</SelectItem>
                <SelectItem value="MP">Matéria-Prima</SelectItem>
                <SelectItem value="PA">Produto Acabado</SelectItem>
                <SelectItem value="CONSUMO">Material de Consumo</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tabela Compacta */}
      <Card className="shadow-md border-blue-100">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-blue-50">
                  <TableHead className="text-primary font-semibold">Produto</TableHead>
                  <TableHead className="text-primary font-semibold">Tipo</TableHead>
                  <TableHead className="text-primary font-semibold">Depósito</TableHead>
                  <TableHead className="text-primary font-semibold">Lote</TableHead>
                  <TableHead className="text-right text-primary font-semibold">Quantidade</TableHead>
                  <TableHead className="text-right text-primary font-semibold">Valor Unit.</TableHead>
                  <TableHead className="text-right text-primary font-semibold">Valor Total</TableHead>
                  <TableHead className="text-primary font-semibold">Status</TableHead>
                  <TableHead className="text-primary font-semibold">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((item) => (
                  <TableRow key={item.id} className="hover:bg-blue-50 transition-colors">
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getTypeIcon(item.type)}
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{item.product}</p>
                          <p className="text-xs text-gray-500">{item.sku}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-700">{getTypeLabel(item.type)}</span>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm text-gray-900">{item.warehouse}</p>
                        <p className="text-xs text-gray-500">{item.location}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-700">{item.lot}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-medium text-gray-900">{item.quantity} {item.unit}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="text-gray-700">R$ {item.unitCost.toFixed(2)}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-medium text-gray-900">R$ {item.totalValue.toFixed(2)}</span>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(item.status)}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" className="text-primary hover:bg-blue-50">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default StockReport

