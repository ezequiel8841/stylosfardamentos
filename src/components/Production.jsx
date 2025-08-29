import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog.jsx'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs.jsx'
import {
  Plus,
  Factory,
  Play,
  Pause,
  CheckCircle,
  Clock,
  AlertTriangle,
  Shirt,
  Scissors,
  Ruler,
  Box,
  Package,
  ArrowRight
} from 'lucide-react'

const Production = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [activeTab, setActiveTab] = useState('orders')
  const [newOrderData, setNewOrderData] = useState({
    product: '',
    plannedQty: '',
    warehouse: ''
  })

  // Dados mockados adaptados para fardamentos
  const productionOrders = [
    {
      id: 'OP-2024-001',
      product: 'Camisa Polo Masculina G',
      sku: 'POLO-MASC-G',
      plannedQty: 100,
      producedQty: 75,
      status: 'EM_ANDAMENTO',
      warehouse: 'Depósito de Acabados',
      createdBy: 'João Silva',
      createdAt: '2024-01-15',
      estimatedCost: 4500.00
    },
    {
      id: 'OP-2024-002',
      product: 'Calça Jeans Masculina M',
      sku: 'CALCA-JEANS-M',
      plannedQty: 50,
      producedQty: 50,
      status: 'FINALIZADA',
      warehouse: 'Depósito de Acabados',
      createdBy: 'Maria Santos',
      createdAt: '2024-01-14',
      estimatedCost: 3000.00
    },
    {
      id: 'OP-2024-003',
      product: 'Jaleco Feminino P',
      sku: 'JALECO-FEM-P',
      plannedQty: 200,
      producedQty: 0,
      status: 'ABERTA',
      warehouse: 'Depósito Principal',
      createdBy: 'Carlos Oliveira',
      createdAt: '2024-01-16',
      estimatedCost: 8000.00
    }
  ]

  const bomItems = [
    {
      id: 1,
      productId: 'POLO-MASC-G',
      rawMaterial: 'Malha PV Azul',
      sku: 'MALHA-PV-AZUL',
      qtyPerBatch: 1.5,
      unit: 'm',
      availableStock: 450,
      suggestedLot: 'L001-2024-01'
    },
    {
      id: 2,
      productId: 'POLO-MASC-G',
      rawMaterial: 'Linha de Costura Branca',
      sku: 'LINHA-BRANCA',
      qtyPerBatch: 0.05,
      unit: 'un',
      availableStock: 8,
      suggestedLot: 'L003-2024-01'
    },
    {
      id: 3,
      productId: 'POLO-MASC-G',
      rawMaterial: 'Etiqueta G',
      sku: 'ETIQ-G',
      qtyPerBatch: 1,
      unit: 'un',
      availableStock: 500,
      suggestedLot: 'L005-2024-01'
    }
  ]

  const finishedProducts = [
    { id: 1, name: 'Camisa Polo Masculina G', sku: 'POLO-MASC-G' },
    { id: 2, name: 'Calça Jeans Masculina M', sku: 'CALCA-JEANS-M' },
    { id: 3, name: 'Jaleco Feminino P', sku: 'JALECO-FEM-P' }
  ]

  const warehouses = ['Depósito Principal', 'Depósito de Acabados', 'Depósito de Aviamentos']

  const getStatusBadge = (status) => {
    switch (status) {
      case 'ABERTA':
        return <Badge className="bg-blue-100 text-blue-800">Aberta</Badge>
      case 'EM_ANDAMENTO':
        return <Badge className="bg-amber-100 text-amber-800">Em Andamento</Badge>
      case 'FINALIZADA':
        return <Badge className="bg-green-100 text-green-800">Finalizada</Badge>
      case 'CANCELADA':
        return <Badge variant="destructive">Cancelada</Badge>
      default:
        return <Badge variant="outline">-</Badge>
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'ABERTA':
        return <Clock className="h-4 w-4 text-blue-600" />
      case 'EM_ANDAMENTO':
        return <Play className="h-4 w-4 text-amber-600" />
      case 'FINALIZADA':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'CANCELADA':
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return null
    }
  }

  const handleCreateOrder = (e) => {
    e.preventDefault()
    console.log('Nova ordem de produção criada:', newOrderData)
    setIsDialogOpen(false)
    setNewOrderData({ product: '', plannedQty: '', warehouse: '' })
  }

  const handleTransform = (e) => {
    e.preventDefault()
    // Lógica de transformação aqui
    console.log('Transformação realizada!')
    // Exemplo: Simular consumo de MP e produção de PA
    alert('Transformação simulada com sucesso! Matéria-prima consumida e produto acabado gerado.')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Transformação (Produção)</h2>
          <p className="text-gray-600">Gerenciamento de ordens de produção e transformação de tecidos em fardamentos</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary-dark text-white">
              <Plus className="h-4 w-4 mr-2" />
              Nova Ordem de Produção
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-primary">Nova Ordem de Produção</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateOrder} className="space-y-4">
              <div>
                <Label htmlFor="product">Fardamento a Produzir *</Label>
                <Select value={newOrderData.product} onValueChange={(value) => setNewOrderData({...newOrderData, product: value})}>
                  <SelectTrigger className="border-blue-200 focus:border-primary focus:ring-primary">
                    <SelectValue placeholder="Selecionar fardamento" />
                  </SelectTrigger>
                  <SelectContent>
                    {finishedProducts.map(product => (
                      <SelectItem key={product.id} value={product.sku}>
                        {product.name} ({product.sku})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="quantity">Quantidade Planejada (Unidades) *</Label>
                <Input
                  id="quantity"
                  type="number"
                  placeholder="Quantidade de fardamentos a produzir"
                  value={newOrderData.plannedQty}
                  onChange={(e) => setNewOrderData({...newOrderData, plannedQty: e.target.value})}
                  required
                  className="border-blue-200 focus:border-primary focus:ring-primary"
                />
              </div>

              <div>
                <Label htmlFor="warehouse">Depósito de Destino *</Label>
                <Select value={newOrderData.warehouse} onValueChange={(value) => setNewOrderData({...newOrderData, warehouse: value})}>
                  <SelectTrigger className="border-blue-200 focus:border-primary focus:ring-primary">
                    <SelectValue placeholder="Selecionar depósito de destino" />
                  </SelectTrigger>
                  <SelectContent>
                    {warehouses.map(warehouse => (
                      <SelectItem key={warehouse} value={warehouse}>
                        {warehouse}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="text-primary border-primary hover:bg-blue-100">
                  Cancelar
                </Button>
                <Button type="submit" className="bg-primary hover:bg-primary-dark text-white">
                  Criar Ordem
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-lg border-primary-foreground">
          <CardContent className="p-6 flex items-center">
            <Clock className="h-8 w-8 text-primary" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Ordens Abertas</p>
              <p className="text-2xl font-bold text-gray-900">
                  {productionOrders.filter(o => o.status === 'ABERTA').length}
              </p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-lg border-primary-foreground">
          <CardContent className="p-6 flex items-center">
            <Play className="h-8 w-8 text-amber-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Em Andamento</p>
              <p className="text-2xl font-bold text-gray-900">
                  {productionOrders.filter(o => o.status === 'EM_ANDAMENTO').length}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-primary-foreground">
          <CardContent className="p-6 flex items-center">
            <CheckCircle className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Finalizadas</p>
              <p className="text-2xl font-bold text-gray-900">
                  {productionOrders.filter(o => o.status === 'FINALIZADA').length}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-primary-foreground">
          <CardContent className="p-6 flex items-center">
            <Factory className="h-8 w-8 text-primary" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total de OPs</p>
              <p className="text-2xl font-bold text-gray-900">{productionOrders.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 bg-blue-100">
          <TabsTrigger value="orders" className="data-[state=active]:bg-primary data-[state=active]:text-white">Ordens de Produção</TabsTrigger>
          <TabsTrigger value="consumption" className="data-[state=active]:bg-primary data-[state=active]:text-white">Consumo de Insumos</TabsTrigger>
          <TabsTrigger value="output" className="data-[state=active]:bg-primary data-[state=active]:text-white">Apontamento de Fardamento</TabsTrigger>
        </TabsList>

        <TabsContent value="orders">
          <Card className="shadow-lg border-primary-foreground">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Ordens de Produção Ativas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50">
                      <TableHead className="text-primary">OP</TableHead>
                      <TableHead className="text-primary">Fardamento</TableHead>
                      <TableHead className="text-primary">SKU</TableHead>
                      <TableHead className="text-right text-primary">Planejado</TableHead>
                      <TableHead className="text-right text-primary">Produzido</TableHead>
                      <TableHead className="text-right text-primary">Progresso</TableHead>
                      <TableHead className="text-primary">Status</TableHead>
                      <TableHead className="text-primary">Depósito</TableHead>
                      <TableHead className="text-primary">Criado por</TableHead>
                      <TableHead className="text-primary">Data</TableHead>
                      <TableHead className="text-primary">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {productionOrders.map((order) => {
                      const progress = (order.producedQty / order.plannedQty) * 100
                      return (
                        <TableRow key={order.id} className="hover:bg-blue-50">
                          <TableCell className="font-medium text-gray-800">{order.id}</TableCell>
                          <TableCell className="text-gray-700">{order.product}</TableCell>
                          <TableCell className="text-gray-700">{order.sku}</TableCell>
                          <TableCell className="text-right font-semibold text-primary">{order.plannedQty} un</TableCell>
                          <TableCell className="text-right font-semibold text-gray-800">{order.producedQty} un</TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center space-x-2">
                              <div className="w-16 bg-blue-200 rounded-full h-2">
                                <div 
                                  className="bg-primary h-2 rounded-full" 
                                  style={{ width: `${progress}%` }}
                                ></div>
                              </div>
                              <span className="text-sm font-semibold text-primary">{Math.round(progress)}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-1">
                              {getStatusIcon(order.status)}
                              {getStatusBadge(order.status)}
                            </div>
                          </TableCell>
                          <TableCell className="text-gray-700">{order.warehouse}</TableCell>
                          <TableCell className="text-gray-700">{order.createdBy}</TableCell>
                          <TableCell className="text-gray-700">
                            {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-1">
                              {order.status === 'ABERTA' && (
                                <Button size="sm" variant="outline" className="text-blue-600 hover:bg-blue-100">
                                  <Play className="h-3 w-3" />
                                </Button>
                              )}
                              {order.status === 'EM_ANDAMENTO' && (
                                <Button size="sm" variant="outline" className="text-amber-600 hover:bg-amber-100">
                                  <Pause className="h-3 w-3" />
                                </Button>
                              )}
                              {order.status === 'EM_ANDAMENTO' && (
                                <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white ml-1">
                                  <CheckCircle className="h-3 w-3" />
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
                {productionOrders.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Factory className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>Nenhuma ordem de produção encontrada.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="consumption">
          <Card className="shadow-lg border-primary-foreground">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Consumo de Insumos para Produção</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <Label htmlFor="select-op-consumption" className="text-gray-700">Selecionar Ordem de Produção</Label>
                <Select>
                  <SelectTrigger id="select-op-consumption" className="border-blue-200 focus:border-primary focus:ring-primary">
                    <SelectValue placeholder="Selecionar OP para apontamento de consumo" />
                  </SelectTrigger>
                  <SelectContent>
                    {productionOrders
                      .filter(o => o.status === 'ABERTA' || o.status === 'EM_ANDAMENTO')
                      .map(order => (
                        <SelectItem key={order.id} value={order.id}>
                          {order.id} - {order.product} (Planejado: {order.plannedQty} un)
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50">
                      <TableHead className="text-primary">Matéria-Prima</TableHead>
                      <TableHead className="text-primary">SKU</TableHead>
                      <TableHead className="text-right text-primary">Qtd por Fardamento</TableHead>
                      <TableHead className="text-right text-primary">Estoque Disponível</TableHead>
                      <TableHead className="text-primary">Lote Sugerido</TableHead>
                      <TableHead className="text-right text-primary">Qtd a Consumir</TableHead>
                      <TableHead className="text-primary">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bomItems.map((item) => (
                      <TableRow key={item.id} className="hover:bg-blue-50">
                        <TableCell className="font-medium text-gray-800">{item.rawMaterial}</TableCell>
                        <TableCell className="text-gray-700">{item.sku}</TableCell>
                        <TableCell className="text-right font-semibold text-primary">
                          {item.qtyPerBatch} {item.unit}
                        </TableCell>
                        <TableCell className="text-right text-gray-700">
                          {item.availableStock} {item.unit}
                        </TableCell>
                        <TableCell className="text-gray-700">{item.suggestedLot}</TableCell>
                        <TableCell className="text-right">
                          <Input 
                            type="number" 
                            className="w-24 text-right border-blue-200 focus:border-primary focus:ring-primary"
                            defaultValue={item.qtyPerBatch}
                          />
                        </TableCell>
                        <TableCell>
                          <Button size="sm" className="bg-primary hover:bg-primary-dark text-white">
                            <Scissors className="h-3 w-3 mr-1" /> Consumir
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {bomItems.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Package className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>Selecione uma Ordem de Produção para visualizar os insumos necessários.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="output">
          <Card className="shadow-lg border-primary-foreground">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Apontamento de Fardamento Produzido</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="select-op-output" className="text-gray-700">Ordem de Produção</Label>
                    <Select>
                      <SelectTrigger id="select-op-output" className="border-blue-200 focus:border-primary focus:ring-primary">
                        <SelectValue placeholder="Selecionar OP para apontamento de saída" />
                      </SelectTrigger>
                      <SelectContent>
                        {productionOrders
                          .filter(o => o.status === 'EM_ANDAMENTO')
                          .map(order => (
                            <SelectItem key={order.id} value={order.id}>
                              {order.id} - {order.product} (Produzido: {order.producedQty}/{order.plannedQty} un)
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="qty-produced" className="text-gray-700">Quantidade Produzida (Unidades) *</Label>
                    <Input
                      id="qty-produced"
                      type="number"
                      placeholder="Quantidade de fardamentos produzidos"
                      required
                      className="border-blue-200 focus:border-primary focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="production-date" className="text-gray-700">Data de Produção</Label>
                    <Input
                      id="production-date"
                      type="date"
                      defaultValue={new Date().toISOString().split('T')[0]}
                      className="border-blue-200 focus:border-primary focus:ring-primary"
                    />
                  </div>
                  <div>
                    <Label htmlFor="production-lot" className="text-gray-700">Lote de Produção (Opcional)</Label>
                    <Input
                      id="production-lot"
                      placeholder="Ex: LOTE-FARD-001"
                      className="border-blue-200 focus:border-primary focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-4">
                  <Button type="button" variant="outline" className="text-primary border-primary hover:bg-blue-100">
                    Cancelar
                  </Button>
                  <Button type="submit" className="bg-primary hover:bg-primary-dark text-white" onClick={handleTransform}>
                    <ArrowRight className="h-4 w-4 mr-2" /> Apontar Produção
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default Production


