import React from 'react'
import './Contact.css'

const Contact: React.FC = () => {
  return (
    <div className="contact-page">
      <div className="container">
        <h1>Contactez-nous</h1>
        <p>
          Pour toute question ou réservation, n'hésitez pas à nous contacter :
          <br />
           +2290164605614
          <br />
          ✉️ contact@africafood.com
          <br />
          📍 123 Rue de l'Afrique, Cotonou
        </p>
      </div>
    </div>
  )
}

export default Contact