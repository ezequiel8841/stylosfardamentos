import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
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
  Plus,
  Search,
  Upload,
  TrendingDown,
  AlertCircle,
  Calendar,
  Shirt,
  Scissors,
  Package,
  Factory
} from 'lucide-react'

const ExpenseLoss = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [formData, setFormData] = useState({
    product: '',
    warehouse: '',
    location: '',
    lot: '',
    quantity: '',
    type: '',
    costCenter: '',
    reason: '',
    attachment: null
  })

  // Dados mockados adaptados para fardamentos
  const movements = [
    {
      id: 1,
      date: '2024-01-15',
      product: 'Malha PV Azul',
      sku: 'MALHA-PV-AZUL',
      type: 'DESPESA',
      quantity: 50,
      unit: 'm',
      costCenter: 'Corte',
      reason: 'Amostra para cliente X',
      user: 'João Silva',
      value: 625.00
    },
    {
      id: 2,
      date: '2024-01-14',
      product: 'Brim Pesado Preto',
      sku: 'BRIM-PT-PESADO',
      type: 'PERDA',
      quantity: 2,
      unit: 'kg',
      costCenter: 'Produção',
      reason: 'Tecido danificado por máquina de corte',
      user: 'Maria Santos',
      value: 70.00
    },
    {
      id: 3,
      date: '2024-01-13',
      product: 'Linha de Costura Branca',
      sku: 'LINHA-BRANCA',
      type: 'DESPESA',
      quantity: 1,
      unit: 'un',
      costCenter: 'Costura',
      reason: 'Uso em protótipo de fardamento',
      user: 'Carlos Oliveira',
      value: 5.00
    }
  ]

  const products = [
    { id: 1, name: 'Malha PV Azul', sku: 'MALHA-PV-AZUL', stock: 450, unit: 'm' },
    { id: 2, name: 'Brim Pesado Preto', sku: 'BRIM-PT-PESADO', stock: 12, unit: 'kg' },
    { id: 3, name: 'Linha de Costura Branca', sku: 'LINHA-BRANCA', stock: 8, unit: 'un' },
    { id: 4, name: 'Botão Social 2 Furos', sku: 'BOTAO-2F-SOCIAL', stock: 3, unit: 'pct' }
  ]

  const warehouses = ['Depósito Principal', 'Depósito de Acabados', 'Depósito de Aviamentos']
  const costCenters = ['Corte', 'Costura', 'Acabamento', 'Desenvolvimento', 'Administrativo']

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Lançamento de despesa/perda:', formData)
    setIsDialogOpen(false)
    // Reset form
    setFormData({
      product: '',
      warehouse: '',
      location: '',
      lot: '',
      quantity: '',
      type: '',
      costCenter: '',
      reason: '',
      attachment: null
    })
  }

  const getTypeBadge = (type) => {
    return type === 'DESPESA' 
      ? <Badge className="bg-blue-100 text-blue-800">Despesa</Badge>
      : <Badge variant="destructive" className="bg-red-600 text-white">Perda</Badge>
  }

  const filteredMovements = movements.filter(movement =>
    movement.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
    movement.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    movement.reason.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Lançamentos de Despesa/Perda</h2>
          <p className="text-gray-600">Registrar saídas de tecidos e insumos por despesa ou perda</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary-dark text-white">
              <Plus className="h-4 w-4 mr-2" />
              Novo Lançamento
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-primary">Novo Lançamento de Despesa/Perda</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="product">Tecido/Insumo *</Label>
                  <Select value={formData.product} onValueChange={(value) => 
                    setFormData({...formData, product: value})
                  }>
                    <SelectTrigger className="border-blue-200 focus:border-primary focus:ring-primary">
                      <SelectValue placeholder="Selecionar tecido ou insumo" />
                    </SelectTrigger>
                    <SelectContent>
                      {products.map(product => (
                        <SelectItem key={product.id} value={product.sku}>
                          {product.name} ({product.sku}) - {product.stock} {product.unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="type">Tipo *</Label>
                  <Select value={formData.type} onValueChange={(value) => 
                    setFormData({...formData, type: value})
                  }>
                    <SelectTrigger className="border-blue-200 focus:border-primary focus:ring-primary">
                      <SelectValue placeholder="Selecionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DESPESA">Despesa</SelectItem>
                      <SelectItem value="PERDA">Perda</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="warehouse">Depósito *</Label>
                  <Select value={formData.warehouse} onValueChange={(value) => 
                    setFormData({...formData, warehouse: value})
                  }>
                    <SelectTrigger className="border-blue-200 focus:border-primary focus:ring-primary">
                      <SelectValue placeholder="Selecionar depósito" />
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

                <div>
                  <Label htmlFor="location">Local</Label>
                  <Input
                    id="location"
                    placeholder="Ex: Rua 1 - Prateleira A"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="border-blue-200 focus:border-primary focus:ring-primary"
                  />
                </div>

                <div>
                  <Label htmlFor="lot">Lote</Label>
                  <Input
                    id="lot"
                    placeholder="Número do lote (se aplicável)"
                    value={formData.lot}
                    onChange={(e) => setFormData({...formData, lot: e.target.value})}
                    className="border-blue-200 focus:border-primary focus:ring-primary"
                  />
                </div>

                <div>
                  <Label htmlFor="quantity">Quantidade *</Label>
                  <Input
                    id="quantity"
                    type="number"
                    placeholder="Quantidade a ser retirada"
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                    required
                    className="border-blue-200 focus:border-primary focus:ring-primary"
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="costCenter">Centro de Custo *</Label>
                  <Select value={formData.costCenter} onValueChange={(value) => 
                    setFormData({...formData, costCenter: value})
                  }>
                    <SelectTrigger className="border-blue-200 focus:border-primary focus:ring-primary">
                      <SelectValue placeholder="Selecionar centro de custo" />
                    </SelectTrigger>
                    <SelectContent>
                      {costCenters.map(center => (
                        <SelectItem key={center} value={center}>
                          {center}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="reason">Motivo *</Label>
                  <Textarea
                    id="reason"
                    placeholder="Descreva o motivo da despesa/perda"
                    value={formData.reason}
                    onChange={(e) => setFormData({...formData, reason: e.target.value})}
                    required
                    className="border-blue-200 focus:border-primary focus:ring-primary"
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="attachment">Anexo (Foto/Documento)</Label>
                  <div className="mt-1 flex items-center space-x-2">
                    <Input
                      id="attachment"
                      type="file"
                      accept="image/*,.pdf,.doc,.docx"
                      onChange={(e) => setFormData({...formData, attachment: e.target.files[0]})}
                      className="border-blue-200 focus:border-primary focus:ring-primary"
                    />
                    <Upload className="h-4 w-4 text-gray-400" />
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="text-primary border-primary hover:bg-blue-100">
                  Cancelar
                </Button>
                <Button type="submit" className="bg-primary hover:bg-primary-dark text-white">
                  Registrar Lançamento
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="shadow-lg border-primary-foreground">
          <CardContent className="p-6 flex items-center">
            <TrendingDown className="h-8 w-8 text-primary" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Despesas (Mês)</p>
              <p className="text-2xl font-bold text-gray-900">R$ 630,00</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-lg border-primary-foreground">
          <CardContent className="p-6 flex items-center">
            <AlertCircle className="h-8 w-8 text-red-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Perdas (Mês)</p>
              <p className="text-2xl font-bold text-gray-900">R$ 70,00</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-primary-foreground">
          <CardContent className="p-6 flex items-center">
            <Calendar className="h-8 w-8 text-primary" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Lançamentos (Mês)</p>
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtros e Busca */}
      <Card className="shadow-lg border-primary-foreground">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Histórico de Lançamentos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Buscar por tecido, insumo, SKU ou motivo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-blue-200 focus:border-primary focus:ring-primary"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-blue-50">
                  <TableHead className="text-primary">Data</TableHead>
                  <TableHead className="text-primary">Tecido/Insumo</TableHead>
                  <TableHead className="text-primary">SKU</TableHead>
                  <TableHead className="text-primary">Tipo</TableHead>
                  <TableHead className="text-right text-primary">Quantidade</TableHead>
                  <TableHead className="text-primary">Centro de Custo</TableHead>
                  <TableHead className="text-primary">Motivo</TableHead>
                  <TableHead className="text-primary">Usuário</TableHead>
                  <TableHead className="text-right text-primary">Valor</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMovements.map((movement) => (
                  <TableRow key={movement.id} className="hover:bg-blue-50">
                    <TableCell className="text-gray-700">
                      {new Date(movement.date).toLocaleDateString('pt-BR')}
                    </TableCell>
                    <TableCell className="font-medium text-gray-800">{movement.product}</TableCell>
                    <TableCell className="text-gray-700">{movement.sku}</TableCell>
                    <TableCell>{getTypeBadge(movement.type)}</TableCell>
                    <TableCell className="text-right font-semibold text-primary">
                      {movement.quantity} {movement.unit}
                    </TableCell>
                    <TableCell className="text-gray-700">{movement.costCenter}</TableCell>
                    <TableCell className="max-w-xs truncate text-gray-700" title={movement.reason}>
                      {movement.reason}
                    </TableCell>
                    <TableCell className="text-gray-700">{movement.user}</TableCell>
                    <TableCell className="text-right font-semibold text-gray-800">
                      {movement.value.toLocaleString('pt-BR', { 
                        style: 'currency', 
                        currency: 'BRL' 
                      })}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredMovements.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <Package className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Nenhum lançamento encontrado com os filtros aplicados.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ExpenseLoss


