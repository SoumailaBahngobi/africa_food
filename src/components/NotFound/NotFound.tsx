import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../common/Button/Button'
import { Home } from 'lucide-react'
import './NotFound.css'

const NotFound: React.FC = () => {
  return (
    <div className="not-found">
      <div className="container">
        <div className="not-found-content">
          <h1 className="error-code">404</h1>
          <h2 className="error-title">Page Non Trouvée</h2>
          <p className="error-message">
            La page que vous recherchez n'existe pas ou a été déplacée.
          </p>
          <Link to="/">
            <Button>
              <Home size={20} />
              Retour à l'accueil
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFound