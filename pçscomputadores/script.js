// Banco de Dados simulado com localStorage
class PartsDatabase 
    constructor() {
        this.collection = db.collection('pecas');
    }


    // Carrega dados do localStorage ou inicializa com dados padrão
    loadFromStorage() {
        const storedParts = localStorage.getItem('computerParts');
        if (storedParts) {
            this.parts = JSON.parse(storedParts);
        } else {
            this.initializeDefaultParts();
        }
    }

    // Salva dados no localStorage
    saveToStorage() {
        localStorage.setItem('computerParts', JSON.stringify(this.parts));
    }

    // Inicializa com peças padrão
    initializeDefaultParts() {
        this.parts = [
            {
                id: 1,
                name: "Intel Core i9-13900K",
                category: "processador",
                specs: "24 núcleos, 32 threads, 5.8GHz Turbo",
                price: 3599.99,
                image: "fa-microchip",
                inStock: true
            },
            {
                id: 2,
                name: "AMD Ryzen 7 7800X3D",
                category: "processador",
                specs: "8 núcleos, 16 threads, 5.0GHz Turbo",
                price: 2899.99,
                image: "fa-microchip",
                inStock: true
            },
            {
                id: 3,
                name: "ASUS ROG Strix Z790-E",
                category: "placa-mae",
                specs: "DDR5, PCIe 5.0, WiFi 6E",
                price: 2499.99,
                image: "fa-server",
                inStock: true
            },
            {
                id: 4,
                name: "Gigabyte B650 AORUS Elite",
                category: "placa-mae",
                specs: "AM5, DDR5, PCIe 5.0",
                price: 1499.99,
                image: "fa-server",
                inStock: true
            },
            {
                id: 5,
                name: "Corsair Dominator Platinum 32GB",
                category: "memoria-ram",
                specs: "DDR5-6000MHz, 2x16GB",
                price: 899.99,
                image: "fa-memory",
                inStock: true
            },
            {
                id: 6,
                name: "Kingston Fury Beast 16GB",
                category: "memoria-ram",
                specs: "DDR5-5200MHz, 2x8GB",
                price: 449.99,
                image: "fa-memory",
                inStock: true
            },
            {
                id: 7,
                name: "NVIDIA RTX 4090",
                category: "placa-video",
                specs: "24GB GDDR6X, DLSS 3",
                price: 8999.99,
                image: "fa-tv",
                inStock: true
            },
            {
                id: 8,
                name: "AMD Radeon RX 7900 XTX",
                category: "placa-video",
                specs: "24GB GDDR6, FSR 3",
                price: 5499.99,
                image: "fa-tv",
                inStock: true
            },
            {
                id: 9,
                name: "Samsung 990 Pro 2TB",
                category: "armazenamento",
                specs: "NVMe M.2, 7450MB/s leitura",
                price: 1299.99,
                image: "fa-hdd",
                inStock: true
            },
            {
                id: 10,
                name: "WD Black SN850X 1TB",
                category: "armazenamento",
                specs: "NVMe M.2, 7300MB/s leitura",
                price: 699.99,
                image: "fa-hdd",
                inStock: true
            },
            {
                id: 11,
                name: "Corsair RM850x",
                category: "fonte",
                specs: "850W, 80+ Gold, Modular",
                price: 699.99,
                image: "fa-bolt",
                inStock: true
            },
            {
                id: 12,
                name: "EVGA SuperNOVA 750 G6",
                category: "fonte",
                specs: "750W, 80+ Gold, Modular",
                price: 549.99,
                image: "fa-bolt",
                inStock: false
            },
            {
                id: 13,
                name: "NZXT H7 Flow",
                category: "gabinete",
                specs: "Mid Tower, Vidro Temperado",
                price: 699.99,
                image: "fa-desktop",
                inStock: true
            },
            {
                id: 14,
                name: "Corsair 5000D Airflow",
                category: "gabinete",
                specs: "Mid Tower, Painel Frontal Mesh",
                price: 899.99,
                image: "fa-desktop",
                inStock: true
            },
            {
                id: 15,
                name: "Noctua NH-D15",
                category: "cooler",
                specs: "Air Cooler, 2x140mm Fans",
                price: 499.99,
                image: "fa-snowflake",
                inStock: true
            },
            {
                id: 16,
                name: "Corsair H150i Elite LCD",
                category: "cooler",
                specs: "Water Cooler 360mm, LCD Display",
                price: 1499.99,
                image: "fa-snowflake",
                inStock: true
            },
            {
                id: 17,
                name: "Intel Core i5-13600K",
                category: "processador",
                specs: "14 núcleos, 20 threads, 5.1GHz Turbo",
                price: 1899.99,
                image: "fa-microchip",
                inStock: true
            },
            {
                id: 18,
                name: "NVIDIA RTX 4070 Ti",
                category: "placa-video",
                specs: "12GB GDDR6X, DLSS 3",
                price: 4499.99,
                image: "fa-tv",
                inStock: true
            }
        ];
        this.saveToStorage();
    }

    // Adicionar peça
    async addPart(part)
        try {
            const docRef = await this.collection.add(part);
            return { id: docRef.id, ...part };
        } catch (error) {
            console.error("Erro ao adicionar:", error);
        }

    // Remover peça
   async removePart(id) {
        try {
            await this.collection.doc(id).delete();
        } catch (error) {
            console.error("Erro ao remover:", error);
        }
    }


    // Buscar todas as peças
     async getAllParts() 
        try {
            const snapshot = await this.collection.get();
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
        } catch (error) {
            console.error("Erro ao buscar:", error);
            return [];
        }

    // Buscar por ID
    async getPartById(id) {
        try {
            const doc = await this.collection.doc(id).get();
            return { id: doc.id, ...doc.data() };
        } catch (error) {
            console.error("Erro ao buscar:", error);
            return null;
        }
}
// Atualizar a exibição (agora assíncrona)
async function displayParts(parts) 
    // Seu código de exibição aqui
    // Tudo igual, só muda a chamada inicial
    
// Inicializar banco de dados
const db = new PartsDatabase();

// Função para pesquisar peças
function searchParts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;
    
    let filteredParts = db.getAllParts();
    
    // Filtrar por termo de busca
    if (searchTerm) {
        filteredParts = filteredParts.filter(part => 
            part.name.toLowerCase().includes(searchTerm) ||
            part.specs.toLowerCase().includes(searchTerm)
        );
    }
    
    // Filtrar por categoria
    if (categoryFilter !== 'todas') {
        filteredParts = filteredParts.filter(part => part.category === categoryFilter);
    }
    
    // Filtrar por preço
    if (priceFilter !== 'todos') {
        const [min, max] = priceFilter.split('-').map(val => 
            val.endsWith('+') ? val.slice(0, -1) : val
        );
        
        filteredParts = filteredParts.filter(part => {
            if (priceFilter === '3000+') {
                return part.price >= 3000;
            }
            return part.price >= parseInt(min) && part.price <= parseInt(max);
        });
    }
    
    displayParts(filteredParts);
}

// Função para aplicar filtros
function filterParts() {
    searchParts();
}

// Função para limpar filtros
function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = 'todas';
    document.getElementById('priceFilter').value = 'todos';
    displayParts(db.getAllParts());
}

// Função para exibir peças
function displayParts(parts) {
    const container = document.getElementById('partsContainer');
    const resultsCount = document.getElementById('resultsCount');
    const noResults = document.getElementById('noResults');
    
    // Atualizar contagem
    resultsCount.textContent = `${parts.length} peças encontradas`;
    
    // Limpar container
    container.innerHTML = '';
    
    if (parts.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    // Criar cards para cada peça
    parts.forEach(part => {
        const card = document.createElement('div');
        card.className = 'part-card';
        card.innerHTML = `
            <div class="part-image">
                <i class="fas ${part.image}"></i>
            </div>
            <div class="part-info">
                <span class="part-category">${getCategoryName(part.category)}</span>
                <h3 class="part-name">${part.name}</h3>
                <p class="part-specs">${part.specs}</p>
                <div class="part-price">R$ ${part.price.toFixed(2)}</div>
                <span class="part-availability ${part.inStock ? 'in-stock' : 'out-of-stock'}">
                    ${part.inStock ? 'Em Estoque' : 'Fora de Estoque'}
                </span>
            </div>
        `;
        
        // Adicionar evento de clique para ver detalhes
        card.addEventListener('click', () => showPartDetails(part));
        
        container.appendChild(card);
    });
}

// Função para obter nome da categoria
function getCategoryName(category) {
    const categories = {
        'processador': 'Processador',
        'placa-mae': 'Placa-mãe',
        'memoria-ram': 'Memória RAM',
        'placa-video': 'Placa de Vídeo',
        'armazenamento': 'Armazenamento',
        'fonte': 'Fonte',
        'gabinete': 'Gabinete',
        'cooler': 'Cooler'
    };
    return categories[category] || category;
}

// Função para mostrar detalhes da peça (modal simples)
function showPartDetails(part) {
    alert(`
        ${part.name}
        
        Categoria: ${getCategoryName(part.category)}
        Especificações: ${part.specs}
        Preço: R$ ${part.price.toFixed(2)}
        Disponibilidade: ${part.inStock ? 'Em Estoque' : 'Fora de Estoque'}
    `);
}

// Inicializar a página carregando todas as peças
document.addEventListener('DOMContentLoaded', () => {
    displayParts(db.getAllParts());
    
    // Adicionar evento de pesquisa ao pressionar Enter
    document.getElementById('searchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchParts();
        }
    });
});