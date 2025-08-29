// Serviço de API para consumir dados da sandbox JSON local

const API_BASE_URL = '/api'

// Função genérica para fazer requisições
const fetchData = async (endpoint) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    return await response.json()
  } catch (error) {
    console.error(`Erro ao buscar dados de ${endpoint}:`, error)
    throw error
  }
}

// Função para simular delay de rede (opcional)
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// APIs de Empresas
export const companiesAPI = {
  getAll: () => fetchData('companies.json'),
  getById: async (id) => {
    const companies = await fetchData('companies.json')
    return companies.find(company => company.id === id)
  }
}

// APIs de Usuários
export const usersAPI = {
  getAll: () => fetchData('users.json'),
  getById: async (id) => {
    const users = await fetchData('users.json')
    return users.find(user => user.id === id)
  },
  getByCompany: async (companyId) => {
    const users = await fetchData('users.json')
    return users.filter(user => user.company_id === companyId)
  }
}

// APIs de Depósitos
export const warehousesAPI = {
  getAll: () => fetchData('warehouses.json'),
  getById: async (id) => {
    const warehouses = await fetchData('warehouses.json')
    return warehouses.find(warehouse => warehouse.id === id)
  }
}

// APIs de Locais
export const locationsAPI = {
  getAll: () => fetchData('locations.json'),
  getById: async (id) => {
    const locations = await fetchData('locations.json')
    return locations.find(location => location.id === id)
  },
  getByWarehouse: async (warehouseId) => {
    const locations = await fetchData('locations.json')
    return locations.filter(location => location.warehouse_id === warehouseId)
  }
}

// APIs de Produtos
export const getProducts = () => fetchData('products.json')
export const productsAPI = {
  getAll: () => fetchData('products.json'),
  getById: async (id) => {
    const products = await fetchData('products.json')
    return products.find(product => product.id === id)
  },
  getByCompany: async (companyId) => {
    const products = await fetchData('products.json')
    return products.filter(product => product.company_id === companyId)
  },
  getByType: async (type) => {
    const products = await fetchData('products.json')
    return products.filter(product => product.tipo === type)
  },
  getActive: async () => {
    const products = await fetchData('products.json')
    return products.filter(product => product.ativo === true)
  }
}

// APIs de Lotes
export const stockLotsAPI = {
  getAll: () => fetchData('stock_lots.json'),
  getById: async (id) => {
    const lots = await fetchData('stock_lots.json')
    return lots.find(lot => lot.id === id)
  },
  getByProduct: async (productId) => {
    const lots = await fetchData('stock_lots.json')
    return lots.filter(lot => lot.product_id === productId)
  }
}

// APIs de Saldo de Estoque
export const getStockBalance = () => fetchData('stock_balance.json')
export const stockBalanceAPI = {
  getAll: () => fetchData('stock_balance.json'),
  getById: async (id) => {
    const balances = await fetchData('stock_balance.json')
    return balances.find(balance => balance.id === id)
  },
  getByProduct: async (productId) => {
    const balances = await fetchData('stock_balance.json')
    return balances.filter(balance => balance.product_id === productId)
  },
  getByWarehouse: async (warehouseId) => {
    const balances = await fetchData('stock_balance.json')
    return balances.filter(balance => balance.warehouse_id === warehouseId)
  },
  // Função para obter relatório de estoque com dados enriquecidos
  getStockReport: async () => {
    const [balances, products, warehouses, locations, lots] = await Promise.all([
      fetchData('stock_balance.json'),
      fetchData('products.json'),
      fetchData('warehouses.json'),
      fetchData('locations.json'),
      fetchData('stock_lots.json')
    ])

    return balances.map(balance => {
      const product = products.find(p => p.id === balance.product_id)
      const warehouse = warehouses.find(w => w.id === balance.warehouse_id)
      const location = locations.find(l => l.id === balance.location_id)
      const lot = lots.find(l => l.id === balance.lote_id)

      // Determinar status do estoque
      let status = 'normal'
      if (product && balance.qty_atual <= product.estoque_minimo * 0.5) {
        status = 'critical'
      } else if (product && balance.qty_atual <= product.estoque_minimo) {
        status = 'low'
      }

      return {
        ...balance,
        product: product ? {
          nome: product.nome,
          sku: product.sku,
          tipo: product.tipo,
          unidade: product.unidade,
          estoque_minimo: product.estoque_minimo
        } : null,
        warehouse: warehouse ? {
          nome: warehouse.nome,
          sigla: warehouse.sigla
        } : null,
        location: location ? {
          codigo: location.codigo,
          descricao: location.descricao
        } : null,
        lot: lot ? {
          codigo_lote: lot.codigo_lote,
          validade: lot.validade
        } : null,
        status
      }
    })
  }
}

// APIs de BOM
export const getBOMs = () => fetchData('bom.json')
export const bomAPI = {
  getAll: () => fetchData('bom.json'),
  getById: async (id) => {
    const boms = await fetchData('bom.json')
    return boms.find(bom => bom.id === id)
  },
  getByProduct: async (productId) => {
    const boms = await fetchData('bom.json')
    return boms.find(bom => bom.product_finished_id === productId)
  },
  getActive: async () => {
    const boms = await fetchData('bom.json')
    return boms.filter(bom => bom.ativo === true)
  }
}

// APIs de Ordens de Produção
export const productionOrdersAPI = {
  getAll: () => fetchData('production_orders.json'),
  getById: async (id) => {
    const orders = await fetchData('production_orders.json')
    return orders.find(order => order.id === id)
  },
  getByStatus: async (status) => {
    const orders = await fetchData('production_orders.json')
    return orders.filter(order => order.status === status)
  },
  getByCompany: async (companyId) => {
    const orders = await fetchData('production_orders.json')
    return orders.filter(order => order.company_id === companyId)
  }
}

// APIs de Movimentações de Estoque
export const stockMovementsAPI = {
  getAll: () => fetchData('stock_movements.json'),
  getById: async (id) => {
    const movements = await fetchData('stock_movements.json')
    return movements.find(movement => movement.id === id)
  },
  getByType: async (type) => {
    const movements = await fetchData('stock_movements.json')
    return movements.filter(movement => movement.tipo === type)
  },
  getByProduct: async (productId) => {
    const movements = await fetchData('stock_movements.json')
    return movements.filter(movement => movement.product_id === productId)
  },
  getRecent: async (limit = 10) => {
    const movements = await fetchData('stock_movements.json')
    return movements
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, limit)
  }
}

// APIs de NF-e
export const nfeAPI = {
  getAll: () => fetchData('nfe_inbound.json'),
  getById: async (id) => {
    const nfes = await fetchData('nfe_inbound.json')
    return nfes.find(nfe => nfe.id === id)
  },
  getByStatus: async (status) => {
    const nfes = await fetchData('nfe_inbound.json')
    return nfes.filter(nfe => nfe.status === status)
  },
  getByCompany: async (companyId) => {
    const nfes = await fetchData('nfe_inbound.json')
    return nfes.filter(nfe => nfe.company_id === companyId)
  }
}

// APIs de Fornecedores
export const suppliersAPI = {
  getAll: () => fetchData('suppliers.json'),
  getById: async (id) => {
    const suppliers = await fetchData('suppliers.json')
    return suppliers.find(supplier => supplier.id === id)
  },
  getByCompany: async (companyId) => {
    const suppliers = await fetchData('suppliers.json')
    return suppliers.filter(supplier => supplier.company_id === companyId)
  },
  getActive: async () => {
    const suppliers = await fetchData('suppliers.json')
    return suppliers.filter(supplier => supplier.ativo === true)
  }
}

// APIs do Dashboard
export const dashboardAPI = {
  getStats: () => fetchData('dashboard_stats.json'),
  getKPIs: async () => {
    const stats = await fetchData('dashboard_stats.json')
    return {
      valorTotalEstoque: stats.valor_total_estoque,
      produtosEmEstoque: stats.produtos_em_estoque,
      ordensProducaoAtivas: stats.ordens_producao_ativas,
      produtosAbaixoMinimo: stats.produtos_abaixo_minimo
    }
  },
  getProdutosBaixoEstoque: async () => {
    const stats = await fetchData('dashboard_stats.json')
    return stats.produtos_baixo_estoque
  },
  getMovimentacoes: async () => {
    const stats = await fetchData('dashboard_stats.json')
    return stats.movimentacoes_recentes
  },
  getAlertas: async () => {
    const stats = await fetchData('dashboard_stats.json')
    return stats.alertas_sistema
  }
}

// Função utilitária para simular operações de escrita (POST, PUT, DELETE)
export const simulateWrite = async (operation, data) => {
  await delay(500) // Simula delay de rede
  console.log(`Simulando ${operation}:`, data)
  return { success: true, message: `${operation} realizada com sucesso`, data }
}

// Exportar todas as APIs
export default {
  companies: companiesAPI,
  users: usersAPI,
  warehouses: warehousesAPI,
  locations: locationsAPI,
  products: productsAPI,
  stockLots: stockLotsAPI,
  stockBalance: stockBalanceAPI,
  bom: bomAPI,
  productionOrders: productionOrdersAPI,
  stockMovements: stockMovementsAPI,
  nfe: nfeAPI,
  suppliers: suppliersAPI,
  dashboard: dashboardAPI,
  simulateWrite
}



