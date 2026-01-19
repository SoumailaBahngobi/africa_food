import React, { useState } from 'react'
import Button from '../components/common/Button/Button'
import { Filter, Search, Clock, Flame } from 'lucide-react'
import './Products.css'

const Products: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const categories = [
    { id: 'all', name: 'Tous' },
    { id: 'rice', name: 'Plats de Riz' },
    { id: 'meat', name: 'Viandes' },
    { id: 'fish', name: 'Poissons' },
    { id: 'vegetarian', name: 'Végétarien' },
    { id: 'desserts', name: 'Desserts' }
  ]

  const products = [
    { 
      id: 1, 
      name: 'Jollof Rice', 
      category: 'rice', 
      price: '500f', 
      description: 'Riz parfumé aux tomates, poivrons et épices traditionnelles',
      prepTime: '30 min',
      spicy: true,
      popular: true
    },
    { 
      id: 2, 
      name: 'Poulet Yassa', 
      category: 'meat', 
      price: '100f', 
      description: 'Poulet mariné au citron et oignons caramélisés',
      prepTime: '45 min',
      spicy: false,
      popular: true
    },
    { 
      id: 3, 
      name: 'Thieboudienne', 
      category: 'fish', 
      price: '200f', 
      description: 'Riz au poisson et légumes traditionnel sénégalais',
      prepTime: '60 min',
      spicy: true,
      popular: true
    },
    { 
      id: 4, 
      name: 'Mafé', 
      category: 'meat', 
      price: '100f', 
      description: 'Ragoût de viande à la sauce arachide onctueuse',
      prepTime: '50 min',
      spicy: false,
      popular: false
    },
    { 
      id: 5, 
      name: 'Attiéké', 
      category: 'vegetarian', 
      price: '100f', 
      description: 'Semoule de manioc accompagnée de sauce tomate',
      prepTime: '25 min',
      spicy: false,
      popular: false
    },
    { 
      id: 6, 
      name: 'Alloco', 
      category: 'desserts', 
      price: '100f', 
      description: 'Bananes plantains frites croustillantes',
      prepTime: '20 min',
      spicy: true,
      popular: true
    }
  ]

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const getCategoryBadgeClass = (category: string) => {
    switch(category) {
      case 'rice': return 'rice'
      case 'meat': return 'meat'
      case 'fish': return 'fish'
      case 'vegetarian': return 'vegetarian'
      case 'desserts': return 'desserts'
      default: return ''
    }
  }

  return (
    <div className="products-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Notre Menu Authentique</h1>
          <p className="page-subtitle">
            Découvrez les saveurs vibrantes et les traditions culinaires de l'Afrique
          </p>
        </div>

        <div className="products-controls">
          <div className="search-bar">
            <Search size={20} />
            <input 
              type="text" 
              placeholder="Rechercher un plat, une spécialité..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="category-filter">
            <div className="filter-label">
              <Filter size={20} />
              <span>Catégories :</span>
            </div>
            <div className="category-buttons">
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="empty-state">
            <Search size={48} />
            <h3>Aucun plat trouvé</h3>
            <p>Essayez de modifier vos critères de recherche</p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSelectedCategory('all')
                setSearchQuery('')
              }}
            >
              Réinitialiser les filtres
            </Button>
          </div>
        ) : (
          <>
            <div className="products-grid">
              {filteredProducts.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    <img 
                      src={`https://images.unsplash.com/photo-${1565299624946 + product.id}?auto=format&fit=crop&w=600&q=80`} 
                      alt={product.name} 
                    />
                    <div className="product-badges">
                      <span className={`product-badge ${getCategoryBadgeClass(product.category)}`}>
                        {product.category}
                      </span>
                      {product.popular && (
                        <span className="product-badge popular">
                          Populaire
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="product-info">
                    <div className="product-header">
                      <h3>{product.name}</h3>
                      {product.spicy && <Flame size={18} color="#e74c3c" />}
                    </div>
                    
                    <p className="product-description">{product.description}</p>
                    
                    <div className="product-meta">
                      <Clock size={16} />
                      <span>{product.prepTime}</span>
                    </div>
                    
                    <div className="product-footer">
                      <span className="product-price">{product.price}</span>
                      <Button 
                        size="small"
                        onClick={() => console.log('Ajouter au panier:', product)}
                      >
                        Ajouter
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="products-stats">
              <p>
                {filteredProducts.length} plat{filteredProducts.length > 1 ? 's' : ''} trouvé{filteredProducts.length > 1 ? 's' : ''}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Products