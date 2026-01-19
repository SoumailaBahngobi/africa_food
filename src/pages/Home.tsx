import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/common/Button/Button'
import { ChevronRight, Star } from 'lucide-react'
import './Home.css'

const Home: React.FC = () => {
  const featuredDishes = [
    {
      id: 1,
      name: 'Jollof Rice',
      description: 'Riz parfumé aux tomates et épices',
      price: '500f',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38',
      rating: 4.8
    },
    {
      id: 2,
      name: 'Poulet Yassa',
      description: 'Poulet mariné au citron et oignons',
      price: '500f',
      image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187',
      rating: 4.9
    },
    {
      id: 3,
      name: 'Mafé',
      description: 'Ragoût de viande à la sauce arachide',
      price: '500f',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',
      rating: 4.7
    }
  ]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Découvrez les <span className="highlight">Saveurs Authentiques</span> de l'Afrique
            </h1>
            <p className="hero-description">
              Des plats traditionnels préparés avec passion, des ingrédients frais et des recettes ancestrales.
            </p>
            <div className="hero-actions">
              <Link to="/products">
                <Button size="large">
                  Voir le Menu <ChevronRight size={20} />
                </Button>
              </Link>
              <Button variant="outline" size="large">
                Commander Maintenant
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="featured-dishes">
        <div className="container">
          <h2 className="section-title">Nos Spécialités</h2>
          <div className="dishes-grid">
            {featuredDishes.map((dish) => (
              <div key={dish.id} className="dish-card">
                <div className="dish-image">
                  <img src={dish.image} alt={dish.name} />
                  <div className="dish-rating">
                    <Star size={16} fill="#ffd700" />
                    <span>{dish.rating}</span>
                  </div>
                </div>
                <div className="dish-info">
                  <h3>{dish.name}</h3>
                  <p>{dish.description}</p>
                  <div className="dish-footer">
                    <span className="dish-price">{dish.price}</span>
                    <Button size="small">Ajouter</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="about-preview">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title">Notre Histoire</h2>
              <p>
                Africa Food est né de la passion pour les cuisines africaines et du désir de partager ces délices avec le monde.
                Notre chef, originaire du Sénégal, combine les techniques modernes avec les recettes traditionnelles familiales.
              </p>
              <Link to="/about" className="learn-more">
                En savoir plus <ChevronRight size={16} />
              </Link>
            </div>
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136" alt="Notre cuisine" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home