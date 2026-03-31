import { useState } from 'react'
import './App.css'

interface Service {
  id: number
  title: string
  description: string
  icon: string
}

interface Lawyer {
  id: number
  name: string
  specialty: string
  experience: string
  image: string
}

function App() {
  const [services] = useState<Service[]>([
    {
      id: 1,
      title: 'Derecho Laboral',
      description: 'Asesoramiento en conflictos laborales, contratos y derechos de trabajadores',
      icon: '⚖️'
    },
    {
      id: 2,
      title: 'Derecho Civil',
      description: 'Resolución de disputas civiles, herencias y propiedades',
      icon: '📋'
    },
    {
      id: 3,
      title: 'Derecho Penal',
      description: 'Defensa legal en casos penales y asesoramiento jurídico especializado',
      icon: '🔨'
    },
    {
      id: 4,
      title: 'Derecho Mercantil',
      description: 'Asesoramiento empresarial, contratos comerciales y regulaciones',
      icon: '💼'
    },
    {
      id: 5,
      title: 'Derecho Familiar',
      description: 'Divorcios, custodia de menores y acuerdos familiares',
      icon: '👨‍👩‍👧‍👦'
    },
    {
      id: 6,
      title: 'Derecho Inmobiliario',
      description: 'Compraventa de propiedades, arrendamientos y litigios inmobiliarios',
      icon: '🏠'
    }
  ])

  const [lawyers] = useState<Lawyer[]>([
    {
      id: 1,
      name: 'Dr. Carlos Mendoza',
      specialty: 'Derecho Laboral',
      experience: '15 años de experiencia',
      image: 'https://via.placeholder.com/300x300?text=Dr.+Mendoza'
    },
    {
      id: 2,
      name: 'Dra. María González',
      specialty: 'Derecho Civil',
      experience: '12 años de experiencia',
      image: 'https://via.placeholder.com/300x300?text=Dra.+González'
    },
    {
      id: 3,
      name: 'Dr. Juan Rodríguez',
      specialty: 'Derecho Penal',
      experience: '18 años de experiencia',
      image: 'https://via.placeholder.com/300x300?text=Dr.+Rodríguez'
    }
  ])

  return (
    <div className="app">
      {/* Header/Navbar */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <h1>⚖️ Asistencia Jurídica Profesional</h1>
          </div>
          <nav className="nav">
            <a href="#inicio">Inicio</a>
            <a href="#servicios">Servicios</a>
            <a href="#equipo">Equipo</a>
            <a href="#contacto">Contacto</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="hero">
        <div className="hero-content">
          <h2>Justicia y Asesoramiento Legal de Calidad</h2>
          <p>Contamos con profesionales altamente capacitados para defender tus derechos</p>
          <button className="cta-button">Solicitar Consulta</button>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="container">
          <h2>Sobre Nosotros</h2>
          <p>
            Somos un equipo de abogados profesionales dedicados a brindar soluciones legales 
            integrales a nuestros clientes. Con más de 50 años de experiencia combinada, 
            hemos ayudado a cientos de personas y empresas a resolver sus conflictos legales 
            de manera efectiva y ética.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="services">
        <div className="container">
          <h2>Nuestros Servicios</h2>
          <div className="services-grid">
            {services.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="equipo" className="team">
        <div className="container">
          <h2>Nuestro Equipo</h2>
          <div className="team-grid">
            {lawyers.map((lawyer) => (
              <div key={lawyer.id} className="team-card">
                <img src={lawyer.image} alt={lawyer.name} className="team-image" />
                <h3>{lawyer.name}</h3>
                <p className="specialty">{lawyer.specialty}</p>
                <p className="experience">{lawyer.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="contact">
        <div className="container">
          <h2>Contáctanos</h2>
          <div className="contact-content">
            <div className="contact-info">
              <div className="info-item">
                <h4>📍 Dirección</h4>
                <p>Calle Principal 123, Ciudad, País</p>
              </div>
              <div className="info-item">
                <h4>📞 Teléfono</h4>
                <p>+1 (555) 123-4567</p>
              </div>
              <div className="info-item">
                <h4>📧 Email</h4>
                <p>info@asistenciajuridica.com</p>
              </div>
              <div className="info-item">
                <h4>🕐 Horario</h4>
                <p>Lunes a Viernes: 9:00 AM - 6:00 PM</p>
              </div>
            </div>
            <form className="contact-form">
              <input type="text" placeholder="Tu nombre" required />
              <input type="email" placeholder="Tu correo electrónico" required />
              <textarea placeholder="Tu mensaje" rows={5} required></textarea>
              <button type="submit" className="submit-button">Enviar Mensaje</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Asistencia Jurídica Profesional. Todos los derechos reservados.</p>
          <p>Diseñado para ser responsivo y editable en cualquier dispositivo</p>
        </div>
      </footer>
    </div>
  )
}

export default App
